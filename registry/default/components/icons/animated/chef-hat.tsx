"use client";
// Generated from icons/motion/chef-hat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChefHat as ChefHatStatic } from "@/registry/default/components/icons/chef-hat";

export const ChefHat = /* @__PURE__ */ createAnimatedIcon(ChefHatStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 0.95],
        [0.23, 0, 0, 0, 0.98, 1.03],
        [0.35, 0, 0, 0, 1.03, 0.92],
        [0.47, 0, 0, 0, 0.98, 1.04],
        [0.59, 0, 0, 0, 1.04, 0.88],
        [0.75, 0, 0, 0, 0.96, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.23, 0, 0, 2],
        [0.35, 0, 0, 3.5],
        [0.47, 0, 0, -2],
        [0.59],
        [0.74, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ChefHat as ChefHatIcon };
