type Request<Item> = Readonly<{ target: Item }>;
export type Selection<Item> = Readonly<{
  current: Item;
  pending: Request<Item> | null;
  failed: Item | null;
  missing: boolean;
}>;
export type Action<Item> =
  | { type: "missing"; target: Item }
  | { type: "select"; target: Item }
  | { type: "step"; by: 1 | -1 }
  | { type: "ready" | "failed"; request: Request<Item> };
export function createSelection<Item>(items: readonly [Item, ...Item[]]) {
  const initialSelection: Selection<Item> = {
    current: items[0],
    missing: false,
    pending: null,
    failed: null,
  };

  function select(
    state: Selection<Item>,
    action: Action<Item>,
  ): Selection<Item> {
    switch (action.type) {
      case "step": {
        const from = state.pending?.target ?? state.current;
        const index =
          (items.indexOf(from) + action.by + items.length) % items.length;
        return select(state, {
          type: "select",
          target: items[index] ?? state.current,
        });
      }
      case "missing":
        return state.current === action.target
          ? { ...state, missing: true, failed: action.target }
          : state;
      case "select":
        if (state.pending?.target === action.target) return state;
        return {
          ...state,
          pending:
            action.target === state.current && !state.missing
              ? null
              : { target: action.target },
          failed: null,
        };
      case "ready":
      case "failed":
        if (state.pending !== action.request) return state;
        return action.type === "ready"
          ? {
              missing: false,
              current: action.request.target,
              pending: null,
              failed: null,
            }
          : {
              ...state,
              pending: null,
              failed: action.request.target,
            };
    }
  }
  return { initialSelection, select };
}
