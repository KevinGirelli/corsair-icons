"use client";
// Generated from icons/motion/cooking-pot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CookingPot as CookingPotStatic } from "@/registry/default/components/icons/cooking-pot";

export const CookingPot = /* @__PURE__ */ createAnimatedIcon(CookingPotStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [4, 8],
      run: [
        [0],
        [0.09, 0, 0, -4],
        [0.18, 0, 0, 0.5],
        [0.29, 0, 0, -5.5],
        [0.39, 0, 0, 0.5],
        [0.5, 0, 0, 1],
        [0.62, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.09, 0, -0.4],
        [0.18, 0, 0.2],
        [0.29, 0, -0.6, -0.8],
        [0.39, 0, 0.2],
        [0.5, 0, 0, 0, 1.02, 0.96],
        [0.63, 0, -1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CookingPot as CookingPotIcon };
