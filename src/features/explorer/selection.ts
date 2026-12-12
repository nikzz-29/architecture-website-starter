export const residences = [
  {
    id: "house-08",
    position: "50% 50%",
    name: "Timber canopy",
    detail: "Deep porch",
    caption:
      "A timber frame stretches across the porch and turns up towards the roof.",
    alt: "A wide shaded porch beside a pale masonry wing.",
  },
  {
    id: "house-07",
    position: "50% 14%",
    name: "Brick corner",
    detail: "Projecting bay",
    caption:
      "The bay reflects the trees. Image marked “Brickland Architecture”.",
    alt: "Red brick walls with a projecting window above a terrace.",
  },
  {
    id: "house-02",
    position: "50% 40%",
    name: "Stone spine",
    detail: "Recessed doorway",
    caption:
      "A narrow column of stone rises past the roof, just to the left of the door.",
    alt: "A tall stone pier set against charcoal walls and a clipped lawn.",
  },
  {
    id: "house-03",
    position: "50% 50%",
    name: "Evening light",
    detail: "Glazed balcony",
    caption: "A strip of light traces the upper roof above a glass balcony.",
    alt: "A house at dusk with stacked horizontal overhangs and warm lights.",
  },
] as const;
type Residence = (typeof residences)[number];
type Request = Readonly<{ target: Residence }>;
type Selection = Readonly<{
  current: Residence;
  pending: Request | null;
  failed: Residence | null;
  missing: boolean;
}>;
type Action =
  | { type: "missing"; target: Residence }
  | { type: "select"; target: Residence }
  | { type: "step"; by: 1 | -1 }
  | { type: "ready" | "failed"; request: Request };
export const initialSelection: Selection = {
  current: residences[0],
  missing: false,
  pending: null,
  failed: null,
};

export function select(state: Selection, action: Action): Selection {
  switch (action.type) {
    case "step": {
      const from = state.pending?.target ?? state.current;
      const index =
        (residences.indexOf(from) + action.by + residences.length) %
        residences.length;
      return select(state, {
        type: "select",
        target: residences[index] ?? state.current,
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
