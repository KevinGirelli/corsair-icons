"use client";
// Generated from icons/motion/layer-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayerArrowDown as LayerArrowDownStatic } from "@/registry/default/components/icons/layer-arrow-down";

export const LayerArrowDown = /* @__PURE__ */ createAnimatedIcon(LayerArrowDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.06],
        [0.16, 0, 0.5],
        [0.3],
        [0.48, 0, 2.2],
        [0.6, 0, 2],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 10],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.2],
        [0.3],
        [0.46, 0, 2, 0, 1, 1.16],
        [0.6, 0, 2, 0, 1, 1.04],
        [0.8, 0, -0.3, 0, 1, 0.99],
        [1],
      ],
      easing: ["", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [12, 20],
      run: [
        [0],
        [0.14, 0, 2, 0, 0.9, 1],
        [0.3, 0, 0, 0, 1.1, 1],
        [0.46, 0, 3.6, 0, 0.9, 1],
        [0.6, 0, 2.4],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { LayerArrowDown as LayerArrowDownIcon };
