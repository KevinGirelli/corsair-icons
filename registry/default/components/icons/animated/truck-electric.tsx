"use client";
// Generated from icons/motion/truck-electric.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TruckElectric as TruckElectricStatic } from "@/registry/default/components/icons/truck-electric";

export const TruckElectric = /* @__PURE__ */ createAnimatedIcon(TruckElectricStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0.8, -0.5],
        [0.23, 0.9],
        [0.35, 1.7, -0.5],
        [0.47, 1.8],
        [0.6, 0.6, -1.7, -3],
        [0.78, -0.3, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4],
      origin: [3, 6],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.35, 0, 0, -3],
        [0.48, 0, 0, 2],
        [0.55, 0, 0, -8, 1.1],
        [0.66, 0, 0, 8, 1.08],
        [0.78, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [5, 6],
      origin: [12, 19],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.48],
        [0.62, 0, 1],
        [0.76, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TruckElectric as TruckElectricIcon };
