const vertex = `#version 300 es
out vec2 uv;
void main(){
 vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 center, velocity, size;
uniform float span;
in vec2 uv;
out vec4 color;
void main(){
 vec2 r=uv-.5;
 float strength=1.-smoothstep(.0,.49,length(r));
 vec2 normal=vec2(-velocity.y,velocity.x);
 vec2 ripple=velocity+normal*.38*sin(dot(r,velocity)*12.);
 vec2 at=(center+r*span-strength*(r*span*.11+7.*ripple))/size;
 vec3 light=texture(photo,at).rgb;
 color=vec4(light*(1.+strength*.08),smoothstep(.0,.24,strength));
}`;

export function refraction(host: HTMLElement, image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", {
    depth: false,
    premultipliedAlpha: false,
  });
  if (!gl) return;
  const program = gl.createProgram();
  const texture = gl.createTexture();
  function dispose() {
    canvas.remove();
    gl?.deleteTexture(texture);
    gl?.deleteProgram(program);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  try {
    if (!program || !texture) throw Error("No photograph surface");
    for (const [kind, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(kind);
      if (!shader) throw Error("No shader");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error("Cannot link photograph shader");
    const span = Math.min(440, host.clientWidth * 0.6);
    canvas.width = canvas.height = Math.round(
      span * Math.min(devicePixelRatio, 2),
    );
    canvas.style.cssText =
      "position:absolute;inset:0;pointer-events:none;width:" +
      span +
      "px;height:" +
      span +
      "px";
    canvas.setAttribute("aria-hidden", "true");
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (gl.getError() !== gl.NO_ERROR) throw Error("No photograph texture");
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const center = uniform("center"),
      velocity = uniform("velocity");
    const fit = Math.max(
      host.clientWidth / image.naturalWidth,
      host.clientHeight / image.naturalHeight,
    );
    const w = fit * image.naturalWidth,
      h = fit * image.naturalHeight;
    const [px = 0.5, py = 0.5] = image.style.objectPosition
      .split(" ")
      .map((n) => parseFloat(n) / 100);
    const dx = (w - host.clientWidth) * px,
      dy = (h - host.clientHeight) * py;
    gl.uniform2f(uniform("size"), w, h);
    gl.uniform1f(uniform("span"), span);
    host.append(canvas);
    return {
      dispose,
      draw(x: number, y: number, vx: number, vy: number) {
        canvas.style.transform =
          "translate(" + (x - span / 2) + "px," + (y - span / 2) + "px)";
        canvas.style.opacity = String(Math.min(1, Math.hypot(vx, vy) * 3));
        gl.uniform2f(center, x + dx, y + dy);
        gl.uniform2f(velocity, vx, vy);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  } catch {
    dispose();
    return;
  }
}
