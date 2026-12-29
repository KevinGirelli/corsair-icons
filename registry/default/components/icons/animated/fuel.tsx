"use client";
// Generated from icons/motion/fuel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Fuel as FuelStatic } from "@/registry/default/components/icons/fuel";

export const Fuel = /* @__PURE__ */ createAnimatedIcon(FuelStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8.5, 9],
      run: [
        [0],
        [0.12, 0, 1],
        [0.22, 0, 0.5],
        [0.34, 0, -1.2],
        [0.44, 0, -0.9],
        [0.58, 0, -3.2],
        [0.78, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [14, 13],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.21, 0, 0, -1],
        [0.35, 0, 0, 5],
        [0.45, 0, 0, -2],
        [0.58, 0, 0, 8],
        [0.76, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1, 2],
      origin: [8, 21],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.01, 0.98],
        [0.48, 0, 0, 0, 1.02, 0.95],
        [0.63, 0, 0, 0, 0.98, 1.08],
        [0.82, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Fuel as FuelIcon };
