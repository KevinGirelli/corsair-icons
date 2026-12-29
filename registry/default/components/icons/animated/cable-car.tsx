"use client";
// Generated from icons/motion/cable-car.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CableCar as CableCarStatic } from "@/registry/default/components/icons/cable-car";

export const CableCar = /* @__PURE__ */ createAnimatedIcon(CableCarStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5, 6, 7],
      origin: [12, 6.5],
      run: [
        [0],
        [0.13, -2, 0.5, 3],
        [0.25, -2.4, 0.6, -6],
        [0.38, -2.4, 0.6, 2],
        [0.5, -2, 0.5, -8],
        [0.68, 1.6, -0.4, 4],
        [0.84, -0.2, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [10, 3],
      run: [
        [0],
        [0.13, -1.5],
        [0.25, -1.8, -0.6],
        [0.5, -1.4, 0.4],
        [0.68, 1.6, -0.6],
        [0.84, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [14, 2],
      run: [
        [0],
        [0.15, -1.3],
        [0.27, -1.8],
        [0.48, -1.6, 0.5],
        [0.7, 1.8],
        [0.85, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { CableCar as CableCarIcon };
