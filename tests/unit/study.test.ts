import { expect, test } from "vitest";
import {
  frameTime,
  Quality,
  sample,
  stroke,
} from "../../src/graphics/controls";
import { pavilion } from "../../src/graphics/pavilion";

test("coordinates map into the canvas with inverted Y, independently of DPR", () => {
  const bounds = { left: 35, top: 200, width: 800, height: 400 };
  const input = { clientX: 235, clientY: 300, timeStamp: 12 };
  expect(sample(input, bounds)).toEqual({ x: 0.25, y: 0.75, time: 12 });
  expect(sample({ ...input, clientX: 34 }, bounds)).toBeUndefined();
  expect(sample({ ...input, clientY: 601 }, bounds)).toBeUndefined();
  expect(sample(input, { ...bounds, width: 0 })).toBeUndefined();
});

test("equal distances produce equal forces across axes and fast moves saturate", () => {
  const start = { x: 0, y: 0, time: 0 },
    end = { x: 0.01, y: 0, time: 10 };
  expect(stroke(start, start)).toBeUndefined();
  expect(stroke(start, end)?.x).toBe(
    stroke(start, { x: 0, y: 0.02, time: 10 })?.y,
  );
  expect(stroke(start, { ...end, time: 40 })?.x).toBe(0.25);
  expect(stroke({ x: 1, y: 0, time: 0 }, start)?.x).toBe(-2.4);
});

test("long frames are bounded and smoothing tracks elapsed time", () => {
  expect(frameTime(2000)).toBe(1 / 30);
  expect(frameTime(-2)).toBe(0);
  const q = new Quality();
  for (let i = 0; i < 8; i++) q.measure(40);
  expect(q.average).toBeCloseTo(40 + (16.67 - 40) * Math.exp(-1));
  expect(q.low).toBe(false);
  for (let i = 0; i < 30; i++) q.measure(40);
  expect(q.low).toBe(true);
  for (let i = 0; i < 180; i++) q.measure(16);
  expect(q.low).toBe(true);
  for (let i = 0; i < 120; i++) q.measure(16);
  expect(q.low).toBe(false);
});

test("quality tiers share deterministic origins and finite projection depths", () => {
  const low = pavilion(512),
    larger = pavilion(1024);
  expect(larger.origins.slice(0, 512 * 4)).toEqual(low.origins);
  expect(
    low.origins.every((v, i) => Number.isFinite(v) && (i % 4 !== 2 || v > 0.5)),
  ).toBe(true);
});

test("the low tier contains all structural groups", () => {
  const { origins } = pavilion(16384);
  const groups = new Set<number>();
  for (let i = 3; i < origins.length; i += 4) {
    const packed = origins[i] ?? -1;
    groups.add(Math.floor(packed));
  }
  expect([...groups].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
});
