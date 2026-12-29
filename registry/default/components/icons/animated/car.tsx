"use client";
// Generated from icons/motion/car.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Car as CarStatic } from "@/registry/default/components/icons/car";

export const Car = /* @__PURE__ */ createAnimatedIcon(CarStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 17],
      run: [
        [0],
        [0.08, 0, -0.7, -2],
        [0.15, 0, 0.2, 1.5],
        [0.26, 0, -1, -3],
        [0.34, 0, 0.3, 2],
        [0.57, 0, -1.4, -3],
        [0.74, 0, 0.3, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.46],
        [0.57, -0.6],
        [0.66, 2.4, 0, -2],
        [0.82, -0.4, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [7, 17],
      run: [
        [0],
        [0.46],
        [0.55, 0, -1],
        [0.64, 0, 0.3],
        [0.78, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [3],
      origin: [17, 17],
      run: [
        [0],
        [0.5],
        [0.6, 0, -1],
        [0.69, 0, 0.3],
        [0.82, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { Car as CarIcon };
