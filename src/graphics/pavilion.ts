type Triple = [number, number, number];
export const part = {
  enclosure: 0,
  terrace: 1,
  lowerRoof: 2,
  upperRoof: 3,
  spine: 4,
  screen: 5,
  upper: 6,
  upperScreen: 7,
} as const;
type Block = {
  group: number;
  min: Triple;
  max: Triple;
  tint: Triple;
  weight: number;
};

const stone: Triple = [0.88, 0.86, 0.81];
const silver: Triple = [0.76, 0.83, 0.88];
const amber: Triple = [1, 0.49, 0.17];
const glass: Triple = [0.49, 0.69, 0.84];

function model() {
  const blocks: Block[] = [];
  function box(
    min: Triple,
    max: Triple,
    tint: Triple,
    weight = 1.6,
    group: number = part.enclosure,
  ) {
    blocks.push({ min, max, tint, weight, group });
  }
  function slab(
    x: number,
    z: number,
    r: number,
    b: number,
    y: number,
    h: number,
    group: number = part.terrace,
  ) {
    box([x, y, z], [r, y + h, b], silver, 1.6, group);
    box(
      [x - 0.01, y + h - 0.035, z],
      [r + 0.01, y + h, b + 0.015],
      stone,
      23,
      group,
    );
  }
  slab(-7, -3, 7, 3.8, 0, 0.24);
  for (let i = 0; i < 5; i++) {
    slab(-1.5, -1, 4, 5.9 - i * 0.42, -0.57 + i * 0.16, 0.115);
  }
  box([-5.9, 0.24, -2.6], [5.7, 2.77, 1.88], glass, 3.2);
  for (let i = -5; i <= 5; i++)
    box([i, 0.24, 1.88], [i + 0.045, 2.77, 1.93], silver, 12);
  for (let i = -2; i < 2; i++)
    box([5.7, 0.24, i], [5.74, 2.77, i + 0.04], stone, 8);
  box([-5.95, 0.24, 1.9], [-3, 2.77, 2.68], stone, 1.45);
  for (let i = 0; i < 18; i++) {
    const x = -2.95 + i * 0.102;
    box([x, 0.24, 2], [x + 0.038, 2.77, 2.13], amber, 5, part.screen);
  }
  box([4.3, 0.24, 1.94], [4.74, 2.77, 2.8], stone, 1.6);
  box([-6, 2.69, 1.95], [5.85, 2.75, 2.05], amber, 26);
  slab(-7.3, -3, 6.65, 3.05, 2.77, 0.23, part.lowerRoof);
  box([-3, 3, -2.7], [5.7, 5.14, 1.48], glass, 3.2, part.upper);
  for (let i = -3; i < 6; i++)
    box([i, 3, 1.48], [i + 0.035, 5.14, 1.55], stone, 8, part.upper);
  for (let i = 0; i < 27; i++) {
    const x = 2.15 + i * 0.14;
    box([x, 3, 1.5], [x + 0.05, 5.14, 1.61], stone, 8, part.upperScreen);
  }
  for (let i = 0; i < 27; i++) {
    const z = 1.84 - i * 0.157;
    box([5.7, 3, z], [5.78, 5.14, z + 0.04], amber, 5, part.upperScreen);
  }
  box([-3, 3, 1.56], [2.15, 3.045, 1.62], amber, 20, part.upper);
  slab(-3.85, -3, 6.24, 2.23, 5.14, 0.2, part.upperRoof);
  box([-4.78, 0.24, 0.3], [-3.48, 5.86, 2.76], stone, 3.8, part.spine);
  return blocks;
}

const eye: Triple = [12, 7.2, 23];
function visible(p: Triple, blocks: Block[]) {
  for (const { min, max } of blocks) {
    if (max[0] <= p[0] || max[1] <= p[1] || max[2] <= p[2]) continue;
    let start = 0.00001,
      end = 1;
    for (const i of [0, 1, 2] as const) {
      const inv = 1 / (eye[i] - p[i]);
      start = Math.max(start, (min[i] - p[i]) * inv);
      end = Math.min(end, (max[i] - p[i]) * inv);
      if (start >= end) break;
    }
    if (start < end) return false;
  }
  return true;
}

export function pavilion(count: number) {
  let seed = 123;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const blocks = model();
  let area = 0;
  const faces = blocks.flatMap((block) => {
    const { min, max, weight } = block;
    const size = max.map((n, i) => n - (min[i] ?? 0));
    return ([0, 1, 2] as const).map((axis) => {
      area +=
        weight *
        (axis === 1 && weight > 12 ? 0.001 : axis === 1 ? 0.91 : 1) *
        (size[(axis + 1) % 3] ?? 0) *
        (size[(axis + 2) % 3] ?? 0);
      return { block, axis, area };
    });
  });
  const origins = new Float32Array(count * 4),
    colors = new Float32Array(count * 3);
  for (let i = 0; i < count;) {
    const pick = random() * area;
    const face = faces.find((f) => f.area >= pick);
    if (!face) continue;
    const {
      axis,
      block: { min, max, tint },
    } = face;
    const p: Triple = [0, 0, 0];
    for (const k of [0, 1, 2] as const)
      p[k] = axis === k ? max[k] : min[k] + random() * (max[k] - min[k]);
    if (!visible(p, blocks)) continue;
    const [x, y, z] = p;
    const side = (23 * x - 12 * z) / Math.hypot(12, 23);
    const along = (12 * x + 23 * z) / Math.hypot(12, 23);
    const depth = 27 - along * 0.984 - (y - 1.72) * 0.205;
    const up = (y - 1.72) * 0.984 - along * 0.205;
    origins.set(
      [
        (side + 0.16) / 18.8,
        up / 20.5,
        depth / 27,
        face.block.group + Math.min(random(), 0.999999),
      ],
      i * 4,
    );
    const level = y > 3 ? 5.14 : 2.77;
    const shade =
      axis === 1
        ? 1
        : tint === glass
          ? 0.66 + 1.25 * Math.pow(Math.sin(x * 1.52 + z * 0.5), 4)
          : 0.6 + 0.58 * Math.min(1, Math.abs(y - level) * 1.5);
    const light =
      shade *
      (axis === 0 ? 0.73 : axis === 1 ? 1.1 : 1.55) *
      (0.53 + random() * 0.62);
    const wash = tint === glass ? Math.exp(-Math.abs(level - y) * 1.8) : 0;
    for (const k of [0, 1, 2] as const)
      colors[i * 3 + k] =
        light * (tint[k] + wash * amber[k]) * (tint === amber ? 1.65 : 1);
    i++;
  }
  return { origins, colors };
}
