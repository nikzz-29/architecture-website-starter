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

test("rapid reversals retain bounded outgoing layers and retire only their own request", () => {
  let state = initialSelection;
  for (const by of [-1, 1, 1, 1, 1] as const) {
    const loading = select(state, { type: "step", by });
    if (!loading.pending) throw Error("No photograph requested");
    const next = select(loading, { type: "ready", request: loading.pending });
    expect(next.outgoing[0]).toEqual({ target: state.current, direction: by });
    expect(next.outgoing.length).toBeLessThanOrEqual(3);
    state = next;
  }
  const layer = state.outgoing[1];
  if (!layer) throw Error("No retained layer");
  const retired = select(state, { type: "retire", layer });
  expect(retired.current).toBe(state.current);
  expect(retired.outgoing).toEqual([state.outgoing[0], state.outgoing[2]]);
});
