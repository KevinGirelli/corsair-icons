"use client";
// Generated from icons/motion/layers-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayersPlus as LayersPlusStatic } from "@/registry/default/components/icons/layers-plus";

export const LayersPlus = /* @__PURE__ */ createAnimatedIcon(LayersPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [19, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.4],
        [0.32, 0, 0, 0, 1, 0.4],
        [0.48, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [19, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.4, 1],
        [0.56, 0, 0, 0, 0.4, 1],
        [0.8, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.08],
        [0.19, 0, -4.3],
        [0.25, 0, -5, 0, 1, 1, 0],
        [0.3, 0, -5, 0, 1, 1, 0],
        [0.36, 0, -4.3],
        [0.46, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.08],
        [0.21, 0, -9.3],
        [0.27, 0, -10, 0, 1, 1, 0],
        [0.44, 0, -10, 0, 1, 1, 0],
        [0.5, 0, -9.3],
        [0.62, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", 0.7],
    },
  ],
});
export { LayersPlus as LayersPlusIcon };
