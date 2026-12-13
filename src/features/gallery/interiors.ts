import { createSelection } from "../../lib/selection";

export const interiors = [
  {
    id: "interior-2",
    note: "Pairs of metal fittings follow the slope of the glass.",
    crop: "0% 12%",
    title: "Glass stair",
    caption: "A clear balustrade lets the line of the stair run past the sofa.",
    alt: "A grey sectional below an open staircase with a timber handrail and glass sides.",
    position: "44% 34%",
  },
  {
    id: "interior-1",
    note: "A narrow column of shelves separates the stone from the timber lining.",
    crop: "26% 47%",
    title: "Mirror stone",
    caption: "The fireplace surround reflects the trees across the room.",
    alt: "A glossy green fireplace surround above a long wooden cabinet facing white lounge chairs.",
    position: "48% 49%",
  },
  {
    id: "interior-5",
    note: "Two glazed vessels stand against the vertical wall mouldings.",
    crop: "84% 47%",
    title: "Soft edges",
    caption: "Curved chair backs repeat the rounded end of the dining table.",
    alt: "A slender wooden dining table with upholstered chairs and leafy branches in a tall vase.",
    position: "67% 67%",
  },
  {
    id: "interior-6",
    note: "Dark veins fan out above the black cooktop.",
    crop: "69% 59%",
    title: "Veined light",
    caption: "A strip of light connects the tall cupboards to the range.",
    alt: "A kitchen with a black tap, dark drawers and a lit stone backsplash behind the cooktop.",
    position: "57% 51%",
  },
  {
    id: "interior-3",
    note: "A narrow ledge runs along the base of the glass.",
    crop: "100% 89%",
    title: "Stone recess",
    caption: "Vertical bands in the shower walls run down to the floor.",
    alt: "A walk-in shower with sand-coloured walls, black fittings and a glass partition.",
    position: "61% 64%",
  },
  {
    id: "interior-4",
    note: "The window casts a diagonal shadow across the drawers.",
    crop: "61% 76%",
    title: "First light",
    caption:
      "Sunlight crosses the bedroom floor and climbs the bedside cabinet.",
    alt: "A white two-drawer cabinet and a plant between a tall window and a bed with dark cushions.",
    position: "53% 78%",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof interiors)[number]>(interiors);
