"use client";
// Generated from icons/motion/truck.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Truck as TruckStatic } from "@/registry/default/components/icons/truck";

export const Truck = /* @__PURE__ */ createAnimatedIcon(TruckStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [17, 18],
      run: [
        [0],
        [0.11, 0.7],
        [0.22, 0.1],
        [0.34, 1],
        [0.46, 0.8],
        [0.59, 0.1],
        [0.72, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.23, 1.2, 0, -3],
        [0.35, 1, 0, -4],
        [0.48, -1, 0, -4],
        [0.63, 2, 0, -1],
        [0.81, -0.4, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1, 4],
      origin: [7, 18],
      run: [
        [0],
        [0.24, 0, -0.5],
        [0.36],
        [0.5, 0, 0.4, 1],
        [0.66, 0, -1],
        [0.82, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { Truck as TruckIcon };
