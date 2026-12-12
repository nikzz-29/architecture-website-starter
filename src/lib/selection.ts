type Request<Item> = Readonly<{ target: Item; direction: 1 | -1 }>;
export type Selection<Item> = Readonly<{
  current: Item;
  outgoing: readonly Request<Item>[];
  pending: Request<Item> | null;
  failed: Item | null;
  missing: boolean;
}>;
export type Action<Item> =
  | { type: "retire"; layer: Request<Item> }
  | { type: "missing"; target: Item }
  | { type: "select"; target: Item; direction?: 1 | -1 }
  | { type: "step"; by: 1 | -1 }
  | { type: "ready" | "failed"; request: Request<Item> };
export function createSelection<Item>(items: readonly [Item, ...Item[]]) {
  const initialSelection: Selection<Item> = {
    current: items[0],
    outgoing: [],
    missing: false,
    pending: null,
    failed: null,
  };

  function select(
    state: Selection<Item>,
    action: Action<Item>,
  ): Selection<Item> {
    switch (action.type) {
      case "retire":
        return {
          ...state,
          outgoing: state.outgoing.filter((layer) => layer !== action.layer),
        };
      case "step": {
        const from = state.pending?.target ?? state.current;
        const index =
          (items.indexOf(from) + action.by + items.length) % items.length;
        return select(state, {
          type: "select",
          direction: action.by,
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
              : {
                  target: action.target,
                  direction:
                    action.direction ??
                    (items.indexOf(action.target) > items.indexOf(state.current)
                      ? 1
                      : -1),
                },
          failed: null,
        };
      case "ready":
      case "failed":
        if (state.pending !== action.request) return state;
        return action.type === "ready"
          ? {
              missing: false,
              current: action.request.target,
              outgoing: state.missing
                ? []
                : [
                    {
                      target: state.current,
                      direction: action.request.direction,
                    },
                    ...state.outgoing
                      .filter((layer) => layer.target !== state.current)
                      .slice(0, 2),
                  ],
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
