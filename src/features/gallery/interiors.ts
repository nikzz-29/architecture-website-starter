import { createSelection } from "../../lib/selection";

export const interiors = [
  { id: "interior-2", crop: "0% 12%", position: "44% 34%" },
  { id: "interior-1", crop: "26% 47%", position: "48% 49%" },
  { id: "interior-5", crop: "84% 47%", position: "67% 67%" },
  { id: "interior-6", crop: "69% 59%", position: "57% 51%" },
  { id: "interior-3", crop: "100% 89%", position: "61% 64%" },
  { id: "interior-4", crop: "61% 76%", position: "53% 78%" },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof interiors)[number]>(interiors);
