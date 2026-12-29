"use client";
// Generated from icons/motion/bike.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bike as BikeStatic } from "@/registry/default/components/icons/bike";

export const Bike = /* @__PURE__ */ createAnimatedIcon(BikeStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24, 0, 0, 4],
        [0.36, 0, 0, -6],
        [0.48, 0.4, 0, 3],
        [0.66, 1.6, 0, -2],
        [0.82, -0.4, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2, 3],
      origin: [12, 17.5],
      run: [
        [0],
        [0.11, 0, -0.7, 6],
        [0.23, 0, -0.8, -6],
        [0.35, 0, -0.95, 8],
        [0.47, 0, -0.5, -4],
        [0.64, 0, -0.9, -8],
        [0.81, 0, -0.3, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Bike as BikeIcon };
