"use client";
// Generated from icons/motion/motorbike.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Motorbike as MotorbikeStatic } from "@/registry/default/components/icons/motorbike";

export const Motorbike = /* @__PURE__ */ createAnimatedIcon(MotorbikeStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [5, 20],
      run: [
        [0],
        [0.08, 0, 0, -1.5],
        [0.16, 0, 0, 0.5],
        [0.27, 0, 0, -4],
        [0.37, 0, 0, 0.5],
        [0.56, 0.6, 0, -8],
        [0.82, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [3],
      origin: [19, 17],
      run: [
        [0],
        [0.27, 0, 0.3],
        [0.38, 0, 0.1, 0, 1, 0.94],
        [0.57, 0, 0.7],
        [0.76, 0, 0.1, 0, 1.05, 0.92],
        [0.88, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [4],
      origin: [5, 20],
      run: [
        [0],
        [0.09, 0, 0, 0, 1.01, 0.94],
        [0.18],
        [0.28, 0, 0, 0, 1.01, 0.92],
        [0.39],
        [0.56, 0, 0, 0, 1.01, 0.9],
        [0.8, 0, 0, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Motorbike as MotorbikeIcon };
