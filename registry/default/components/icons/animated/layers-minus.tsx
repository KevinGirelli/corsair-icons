"use client";
// Generated from icons/motion/layers-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayersMinus as LayersMinusStatic } from "@/registry/default/components/icons/layers-minus";

export const LayersMinus = /* @__PURE__ */ createAnimatedIcon(LayersMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 17],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.5, 1],
        [0.54, 0, 0, 0, 0.5, 1],
        [0.72, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2, 4],
      run: [
        [0],
        [0.1],
        [0.27, 0, -4.3],
        [0.36, 0, -5, 0, 1, 1, 0],
        [0.52, 0, -5, 0, 1, 1, 0],
        [0.59, 0, -4.3],
        [0.7, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.66],
        [0.76, 0, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { LayersMinus as LayersMinusIcon };
