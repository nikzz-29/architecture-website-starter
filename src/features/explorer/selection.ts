import { createSelection } from "../../lib/selection";

export const residences = [
  {
    id: "house-08",
    aspect: 1199 / 901,
    direction: "screen",
    studies: [
      [
        "Screen",
        "43% 27%",
        "Vertical fins break up the band of wood between the upper windows.",
        10,
      ],
      [
        "Porch",
        "20% 64%",
        "A horizontal beam shades the glazing below the upright fins.",
        90,
      ],
    ],
    position: "50% 50%",
    name: "Timber canopy",
    guide:
      "Follow the porch beam to the timber screen between the upper windows.",
    detail: "Timber screen",
    caption:
      "A timber frame stretches across the porch and turns up towards the roof.",
    alt: "A wide shaded porch beside a pale masonry wing.",
  },
  {
    id: "house-07",
    aspect: 736 / 865,
    direction: "depth",
    studies: [
      [
        "Bay",
        "89% 36%",
        "The deep window surround frames a reflection of the trees.",
        24,
      ],
      [
        "Entry",
        "23% 68%",
        "The door sits back in shadow beneath the brick return.",
        82,
      ],
    ],
    position: "50% 14%",
    name: "Brick corner",
    guide:
      "Look above the terrace, where the window projects beyond the brickwork.",
    detail: "Projecting bay",
    caption:
      "The bay projects beyond the entry. Image marked “Brickland Architecture”.",
    alt: "Red brick walls with a projecting window above a terrace.",
  },
  {
    id: "house-02",
    aspect: 825 / 1024,
    direction: "vertical",
    studies: [
      [
        "Pier",
        "30% 44%",
        "Thin courses of stone catch the light beside a dark wall lamp.",
        38,
      ],
      [
        "Garden",
        "18% 83%",
        "Rounded shrubs repeat along the base of the straight wall.",
        100,
      ],
    ],
    position: "50% 40%",
    name: "Stone spine",
    guide: "Follow the pier up from the shrubs to the wall light.",
    detail: "Stone courses",
    caption:
      "A narrow column of stone rises past the roof, just to the left of the door.",
    alt: "A tall stone pier set against charcoal walls and a clipped lawn.",
  },
  {
    id: "house-03",
    aspect: 1152 / 1160,
    direction: "horizontal",
    studies: [
      [
        "Eaves",
        "68% 20%",
        "Warm light fills the narrow gap between two roof planes.",
        4,
      ],
      [
        "Balcony",
        "36% 51%",
        "The window frames remain visible through the glass railing.",
        50,
      ],
    ],
    position: "50% 50%",
    name: "Evening light",
    guide: "Trace the bright seam above the upper windows.",
    detail: "Illuminated eaves",
    caption: "Two dark overhangs frame the glass balcony at dusk.",
    alt: "A house at dusk with stacked horizontal overhangs and warm lights.",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof residences)[number]>(residences);
