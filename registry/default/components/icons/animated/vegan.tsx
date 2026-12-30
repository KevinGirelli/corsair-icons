"use client";
// Generated from icons/motion/vegan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Vegan as VeganStatic } from "@/registry/default/components/icons/vegan";

export const Vegan = /* @__PURE__ */ createAnimatedIcon(VeganStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [19, 5],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.23, 0, 0, 3],
        [0.35, 0, 0, -7],
        [0.46, 0, 0, 4],
        [0.59, 0, 0, 5, 0.92],
        [0.75, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.23, 0, 0, 0, 0.98],
        [0.46, 0, 0, 0, 0.97],
        [0.59, 0, 0, 0, 0.92],
        [0.75, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.23, 0, 0, 2],
        [0.35, 0, 0, -3],
        [0.46, 0, 0, 3],
        [0.59, 0, 0.3],
        [0.75, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Vegan as VeganIcon };
