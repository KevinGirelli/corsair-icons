"use client";
// Generated from icons/motion/utensils-crossed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UtensilsCrossed as UtensilsCrossedStatic } from "@/registry/default/components/icons/utensils-crossed";

export const UtensilsCrossed = /* @__PURE__ */ createAnimatedIcon(UtensilsCrossedStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 3],
        [0.22, 0, 0, -1],
        [0.34, 0, 0, 4],
        [0.45, 0, 0, -1.5],
        [0.58, 0, 0, -6],
        [0.73, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, -3],
        [0.22, 0, 0, 1],
        [0.34, 0, 0, -4],
        [0.45, 0, 0, 1.5],
        [0.58, 0, 0, 6],
        [0.73, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98],
        [0.22, 0, 0, 0, 1.02],
        [0.34, 0, 0, 0, 0.97],
        [0.45, 0, 0, 0, 1.02],
        [0.58, 0, 0, 0, 0.95],
        [0.73, 0, -1, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { UtensilsCrossed as UtensilsCrossedIcon };
