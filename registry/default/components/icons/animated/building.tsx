"use client";
// Generated from icons/motion/building.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Building as BuildingStatic } from "@/registry/default/components/icons/building";

export const Building = /* @__PURE__ */ createAnimatedIcon(BuildingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 5, 8],
      origin: [12, 6],
      run: [
        [0],
        [0.1, 0, 0, 6],
        [0.2, 0, 0, -3],
        [0.32, 0, 0, 1],
        [0.44],
        [0.6, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 3, 6],
      origin: [12, 10],
      run: [
        [0],
        [0.16],
        [0.29, 0, 0, 6],
        [0.39, 0, 0, -3],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 4, 7],
      origin: [12, 14],
      run: [
        [0],
        [0.32],
        [0.45, 0, 0, 6],
        [0.55],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.46, 0, 0, 0, 1.02, 0.97],
        [0.58, 0, -1, 3],
        [0.68, 0, 0, -3],
        [0.8, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [9],
      origin: [12, 22],
      run: [
        [0],
        [0.4, 0, 0, 0, 1, 0.93],
        [0.58, 0, 0, 0, 1, 1.09],
        [0.76, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Building as BuildingIcon };
