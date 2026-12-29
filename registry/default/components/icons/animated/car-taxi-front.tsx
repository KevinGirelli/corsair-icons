"use client";
// Generated from icons/motion/car-taxi-front.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CarTaxiFront as CarTaxiFrontStatic } from "@/registry/default/components/icons/car-taxi-front";

export const CarTaxiFront = /* @__PURE__ */ createAnimatedIcon(CarTaxiFrontStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 2],
      run: [
        [0],
        [0.1, 0, -0.8, 0, 1.1, 1],
        [0.22, 0, 0, 0, 0.9, 1],
        [0.34],
        [0.46, 0, -1.4, 0, 1.1, 1],
        [0.58, 0, -0.6],
        [0.74, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1, 2, 3, 4, 5, 6],
      origin: [12, 20],
      run: [
        [0],
        [0.13, -0.8, 0, -2],
        [0.25],
        [0.4, 0.3],
        [0.56, 2, 0, 3],
        [0.7, 1.7, 0.5, -2],
        [0.84, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { CarTaxiFront as CarTaxiFrontIcon };
