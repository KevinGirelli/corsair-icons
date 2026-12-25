"use client";
// Generated from icons/motion/layers-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayersArrowUp as LayersArrowUpStatic } from "@/registry/default/components/icons/layers-arrow-up";

export const LayersArrowUp = /* @__PURE__ */ createAnimatedIcon(LayersArrowUpStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      run: [
        [0],
        [0.14, 0, 1.2],
        [0.36, 0, -2.2],
        [0.6, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 2],
      run: [
        [0],
        [0.14, 0, 0.6],
        [0.38, 0, -1.4, 5],
        [0.58, 0, -1.2, -4],
        [0.78, 0, 0, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.2],
        [0.44, 0, -1.2, 8],
        [0.64, 0, -1, -6],
        [0.83, 0, 0, 2.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { LayersArrowUp as LayersArrowUpIcon };
