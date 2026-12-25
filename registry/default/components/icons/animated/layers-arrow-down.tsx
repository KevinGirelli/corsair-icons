"use client";
// Generated from icons/motion/layers-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayersArrowDown as LayersArrowDownStatic } from "@/registry/default/components/icons/layers-arrow-down";

export const LayersArrowDown = /* @__PURE__ */ createAnimatedIcon(LayersArrowDownStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      run: [
        [0],
        [0.14, 0, 1.2],
        [0.3, 0, -1],
        [0.44, 0, 0.8],
        [0.6, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [7.7, 15.2],
      run: [
        [0],
        [0.14, 0, 1.2, 3],
        [0.28, 0, -1, -18],
        [0.44, 0, 0.8, 3],
        [0.58, 0, -0.6, -13],
        [0.74, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [16.3, 15.2],
      run: [
        [0],
        [0.14, 0, 1.2, -3],
        [0.28, 0, -1, 18],
        [0.44, 0, 0.8, -3],
        [0.58, 0, -0.6, 13],
        [0.74, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { LayersArrowDown as LayersArrowDownIcon };
