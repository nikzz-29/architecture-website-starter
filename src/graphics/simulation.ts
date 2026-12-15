import * as T from "three";
import * as shaders from "./shaders";
import type { stroke } from "./controls";
import type { pavilion } from "./pavilion";

type Target = T.WebGLRenderTarget;
type Movement = ReturnType<typeof stroke>;

function pair(create: () => Target) {
  return {
    read: create(),
    write: create(),
    swap() {
      const last = this.read;
      this.read = this.write;
      this.write = last;
    },
  };
}

export function simulation(
  renderer: T.WebGLRenderer,
  model: ReturnType<typeof pavilion>,
  low: boolean,
) {
  const resources: { dispose(): void }[] = [];
  function own<A extends { dispose(): void }>(resource: A) {
    resources.push(resource);
    return resource;
  }
  function dispose() {
    renderer.setRenderTarget(null);
    for (const resource of resources) resource.dispose();
  }
  const gl = renderer.getContext();
  const n = low ? 128 : 256;
  function target(width = n, height = n / 2, count = 1) {
    const filter = count === 1 ? T.LinearFilter : T.NearestFilter;
    const buffer = own(
      new T.WebGLRenderTarget(width, height, {
        count,
        type: T.HalfFloatType,
        format: T.RGBAFormat,
        depthBuffer: false,
        minFilter: filter,
        magFilter: filter,
      }),
    );
    renderer.setRenderTarget(buffer);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw Error("Incomplete half-float framebuffer");
    renderer.clear();
    return buffer;
  }
  try {
    const velocity = pair(target),
      density = pair(() => target(n * 2, n)),
      pressure = pair(target),
      temporary = target(),
      points = pair(() => target(n, n, 2));
    const data = model.origins.subarray(0, n * n * 4);
    const anchors = own(
      new T.DataTexture(data, n, n, T.RGBAFormat, T.FloatType),
    );
    anchors.needsUpdate = true;
    const slot = (): { value: T.Texture } => ({ value: anchors });
    const uniforms = {
      anchors: { value: anchors },
      source: slot(),
      aux: slot(),
      flow: slot(),
      density: slot(),
      displacement: slot(),
      impulse: { value: new T.Vector2() },
      path: { value: new T.Vector4() },
      dt: { value: 0 },
      section: { value: new T.Vector2() },
      orbit: { value: new T.Vector2() },
      gaze: { value: new T.Vector2() },
      pointSize: { value: 1 },
    };
    function material(fragmentShader: string, vertexShader = shaders.quad) {
      return own(
        new T.RawShaderMaterial({
          uniforms,
          fragmentShader,
          vertexShader,
          glslVersion: T.GLSL3,
          depthWrite: false,
          depthTest: false,
        }),
      );
    }
    const plane = own(new T.PlaneGeometry(2, 2));
    const camera = new T.Camera();
    const programs = new T.Group();
    function pass(shader: string) {
      const mesh = new T.Mesh(plane, material(shader));
      mesh.frustumCulled = false;
      programs.add(mesh);
      return (out: Target, source: Target, aux = source.texture) => {
        uniforms.source.value = source.texture;
        uniforms.aux.value = aux;
        renderer.setRenderTarget(out);
        renderer.render(mesh, camera);
      };
    }
    const transport = pass(shaders.velocity),
      curl = pass(shaders.curl),
      confine = pass(shaders.confine),
      diverge = pass(shaders.divergence),
      solve = pass(shaders.pressure),
      project = pass(shaders.project),
      dye = pass(shaders.dye),
      integrate = pass(shaders.particles);
    const geometry = own(new T.BufferGeometry());
    geometry.setAttribute("position", new T.BufferAttribute(data, 4));
    geometry.setAttribute(
      "tint",
      new T.BufferAttribute(model.colors.subarray(0, n * n * 3), 3),
    );
    const dots = material(shaders.fragment, shaders.vertex);
    dots.transparent = true;
    dots.blending = T.AdditiveBlending;
    const cloud = new T.Points(geometry, dots);
    cloud.frustumCulled = false;
    function prepare() {
      renderer.setRenderTarget(points.write);
      const fields = renderer.compileAsync(programs, camera);
      renderer.setRenderTarget(null);
      return Promise.all([fields, renderer.compileAsync(cloud, camera)]);
    }
    function step(dt: number, move?: Movement) {
      const gaze = uniforms.gaze.value;
      const response = 1 - Math.exp(-dt * (move ? 10 : 4));
      gaze.x += ((move ? move.to.x - 0.5 : 0) - gaze.x) * response;
      gaze.y += ((move ? move.to.y - 0.5 : 0) - gaze.y) * response;
      uniforms.dt.value = dt;
      uniforms.impulse.value.set(move?.x ?? 0, move?.y ?? 0);
      if (move)
        uniforms.path.value.set(move.from.x, move.from.y, move.to.x, move.to.y);
      transport(velocity.write, velocity.read);
      velocity.swap();
      curl(temporary, velocity.read);
      confine(velocity.write, temporary, velocity.read.texture);
      velocity.swap();
      diverge(temporary, velocity.read);
      for (let i = 0; i < (low ? 5 : 8); i++) {
        solve(pressure.write, pressure.read, temporary.texture);
        pressure.swap();
      }
      project(velocity.write, pressure.read, velocity.read.texture);
      velocity.swap();
      dye(density.write, density.read, velocity.read.texture);
      density.swap();
      uniforms.flow.value = velocity.read.texture;
      uniforms.density.value = density.read.texture;
      integrate(points.write, points.read, points.read.textures[1]);
      points.swap();
    }
    function frame(progress: number) {
      const ramp = (a: number, b: number) =>
        T.MathUtils.smoothstep(progress, a, b);
      const lift = ramp(0.23, 0.45) - ramp(0.57, 0.74);
      const fins = ramp(0.44, 0.55) - ramp(0.62, 0.75);
      uniforms.section.value.set(lift, fins);
      uniforms.orbit.value.set(
        0.15 * lift - 0.085 * (1 - ramp(0, 0.22)),
        0.05 * lift,
      );
    }
    function draw() {
      renderer.setRenderTarget(null);
      uniforms.displacement.value = points.read.texture;
      uniforms.pointSize.value =
        (renderer.domElement.width / 495) * (low ? 1.8 : 1);
      renderer.render(cloud, camera);
    }
    function clear() {
      uniforms.gaze.value.set(0, 0);
      for (const field of [velocity, density, pressure, points]) {
        renderer.setRenderTarget(field.read);
        renderer.clear();
      }
    }
    return { prepare, frame, step, draw, clear, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
