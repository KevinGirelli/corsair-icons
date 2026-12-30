"use client";
// Generated from icons/motion/carton-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CartonOff as CartonOffStatic } from "@/registry/default/components/icons/carton-off";

export const CartonOff = /* @__PURE__ */ createAnimatedIcon(CartonOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.97],
        [0.24],
        [0.36, 0, 0, 0, 0.95],
        [0.48, 0, 0, 0, 0.99],
        [0.6, 0, 0, 0, 0.91],
        [0.75, 0, 0, 0, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [16, 6],
      run: [
        [0],
        [0.24, 0, 0, 1.5],
        [0.36, 0, 0, -2],
        [0.48, 0, 0, 2],
        [0.6, 0, 0, -6],
        [0.75, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.48, 0, 0, 0, 0.97],
        [0.6, 0, 0, 0, 0.88],
        [0.74, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -1.5],
        [0.24, 0, 0, 2],
        [0.36, 0, 0, -3],
        [0.48, 0, 0, 2.5],
        [0.6, 0, 0, -1],
        [0.75, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CartonOff as CartonOffIcon };
