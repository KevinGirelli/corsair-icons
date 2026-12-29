"use client";
// Generated from icons/motion/building-complex-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BuildingComplexPlus as BuildingComplexPlusStatic } from "@/registry/default/components/icons/building-complex-plus";

export const BuildingComplexPlus = /* @__PURE__ */ createAnimatedIcon(BuildingComplexPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3, 5],
      origin: [19, 19],
      run: [
        [0],
        [0.09, 0, 0, -12, 1.04],
        [0.18, 0, 0.4, 0, 0.93],
        [0.29, 0, 0, -16, 1.04],
        [0.39, 0, 0.4, 0, 0.9],
        [0.62, 0, 0, 20, 1.08],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 2, 4, 6, 7],
      origin: [10, 21],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.01, 0.97],
        [0.3],
        [0.41, 0, 0, 0, 1.02, 0.94],
        [0.63, 0, 0, 0, 0.98, 1.08],
        [0.82, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BuildingComplexPlus as BuildingComplexPlusIcon };
