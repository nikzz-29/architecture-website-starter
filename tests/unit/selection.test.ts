import { expect, test } from "vitest";
import {
  initialSelection,
  residences,
  select,
} from "../../src/features/explorer/selection";

test("rapid steps follow intent and stale completions cannot replace the last choice", () => {
  const b = select(initialSelection, { type: "step", by: 1 });
  const c = select(b, { type: "step", by: 1 });
  if (!b.pending || !c.pending) throw new Error("Missing requests");
  expect(c.current).toBe(residences[0]);
  expect(c.pending.target).toBe(residences[2]);
  expect(select(c, { type: "ready", request: b.pending })).toBe(c);
  const ready = select(c, { type: "ready", request: c.pending });
  expect(ready.current).toBe(residences[2]);
  expect(select(ready, { type: "failed", request: b.pending })).toBe(ready);
});

test("wrap, cancel and retry distinguish separate requests for the same image", () => {
  const first = select(initialSelection, { type: "step", by: -1 });
  const cancel = select(first, { type: "step", by: 1 });
  expect(cancel).toEqual(initialSelection);
  const last = select(cancel, { type: "step", by: -1 });
  if (!first.pending || !last.pending) throw new Error("Missing requests");
  expect(select(last, { type: "ready", request: first.pending })).toBe(last);
  const failure = select(last, { type: "failed", request: last.pending });
  expect(failure.failed).toBe(residences[3]);
  expect(failure.current).toBe(initialSelection.current);
  expect(select(failure, { type: "step", by: -1 })).toEqual(last);
});
