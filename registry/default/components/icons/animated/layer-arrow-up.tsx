"use client";
// Generated from icons/motion/layer-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayerArrowUp as LayerArrowUpStatic } from "@/registry/default/components/icons/layer-arrow-up";

export const LayerArrowUp = /* @__PURE__ */ createAnimatedIcon(LayerArrowUpStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, 2.6],
        [0.3, 0, 2.6],
        [0.44, 0, -1.6],
        [0.64, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.2, 0, 2.8],
        [0.3, 0, 2.8],
        [0.5, 0, -2.4],
        [0.68, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { LayerArrowUp as LayerArrowUpIcon };
