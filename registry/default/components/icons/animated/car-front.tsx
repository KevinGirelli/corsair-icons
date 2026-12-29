"use client";
// Generated from icons/motion/car-front.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CarFront as CarFrontStatic } from "@/registry/default/components/icons/car-front";

export const CarFront = /* @__PURE__ */ createAnimatedIcon(CarFrontStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.1, 0, -0.7, -4],
        [0.21, 0, -0.9, 4],
        [0.33, 0, 0.7, 0, 1.02, 0.95],
        [0.45, 0, -1.2, 0, 0.99, 1.03],
        [0.58, 0, 0.3, 0, 1.01, 0.98],
        [0.74, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [5, 18],
      run: [
        [0],
        [0.1, 0, 0, 7],
        [0.21, 0, 0, -3],
        [0.33, 0, 0, 6],
        [0.45, 0, 0, -3],
        [0.58, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [5],
      origin: [19, 18],
      run: [
        [0],
        [0.1, 0, 0, 3],
        [0.21, 0, 0, -7],
        [0.33, 0, 0, -6],
        [0.45, 0, 0, 3],
        [0.58, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [1, 2],
      origin: [12, 14],
      run: [
        [0],
        [0.5],
        [0.6, 0, 0.4, 0, 0.9],
        [0.69, 0, -0.4, 0, 1.05],
        [0.79, 0, 0.4, 0, 0.9],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { CarFront as CarFrontIcon };
