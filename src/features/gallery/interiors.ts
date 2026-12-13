import { createSelection } from "../../lib/selection";

export const interiors = [
  {
    id: "interior-2",
    note: "The low sofa wraps around a square table beneath the mezzanine.",
    crop: "50% 88%",
    title: "Pendant light",
    caption:
      "A cluster of bare bulbs hangs at different heights beside the open stair.",
    alt: "A double-height living room with a grey corner sofa below a timber mezzanine.",
    position: "50% 30%",
  },
  {
    id: "interior-1",
    note: "Thin vertical rods pick up the rhythm of the stair treads.",
    crop: "100% 20%",
    title: "Garden view",
    caption:
      "Open treads frame a long view through the living room to the trees beyond.",
    alt: "Daylight enters a long grey living room with a staircase on the right.",
    position: "50% 53%",
  },
  {
    id: "interior-5",
    note: "Two narrow lines of light draw the ceiling into the distance.",
    crop: "50% 5%",
    title: "Low light",
    caption: "Recessed lights trace a path from the sofa to the kitchen.",
    alt: "A dark lounge with a low round table and a lit counter beyond.",
    position: "50% 46%",
  },
  {
    id: "interior-6",
    note: "Four dark stools line up along the projecting counter.",
    crop: "25% 94%",
    title: "Island kitchen",
    caption: "The long black canopy echoes the shape of the island below.",
    alt: "A broad kitchen island with a dark worktop and three cylindrical pendants.",
    position: "50% 51%",
  },
  {
    id: "interior-3",
    note: "The open end of the bar leaves room for two stools.",
    crop: "87% 90%",
    title: "Timber frame",
    caption:
      "A band of wood folds up from the counter and over the pendant lights.",
    alt: "A kitchen with a timber breakfast bar and four exposed bulbs.",
    position: "50% 43%",
  },
  {
    id: "interior-4",
    note: "The pale peninsula cuts across the darker run of cabinets.",
    crop: "10% 70%",
    title: "Corner glow",
    caption: "A line of amber light follows the turn of the counter.",
    alt: "Warm cabinet lighting in a compact kitchen with a peninsula and dark stools.",
    position: "50% 52%",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof interiors)[number]>(interiors);
