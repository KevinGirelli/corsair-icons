"use client";
// Generated from icons/motion/flower.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Flower as FlowerStatic } from "@/registry/default/components/icons/flower";

export const Flower = /* @__PURE__ */ createAnimatedIcon(FlowerStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 7],
        [0.25, 0, 0, 5],
        [0.38, 0, 0, 12],
        [0.51, 0, 0, 9],
        [0.66, 0, 0, -6],
        [0.83, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.92],
        [0.25, 0, 0, 0, 1.03],
        [0.38, 0, 0, 0, 0.9],
        [0.51, 0, 0, 0, 1.04],
        [0.66, 0, 0, 0, 1.03],
        [0.83, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.25, 0, 0.2],
        [0.51, 0, 0.3],
        [0.66, 0, -1],
        [0.83, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Flower as FlowerIcon };
