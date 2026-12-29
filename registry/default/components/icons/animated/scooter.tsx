"use client";
// Generated from icons/motion/scooter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scooter as ScooterStatic } from "@/registry/default/components/icons/scooter";

export const Scooter = /* @__PURE__ */ createAnimatedIcon(ScooterStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [11, 20],
      run: [
        [0],
        [0.08, 0, -0.9, -1],
        [0.16, 0, 0.1, 1],
        [0.24, 0, -1.1, 1],
        [0.33, 0, 0.1, -2],
        [0.52, 0, 1, 5],
        [0.7, 0, -1.4, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 2],
      origin: [18.5, 11],
      run: [
        [0],
        [0.1, 0, 0, -5],
        [0.19, 0, 0, 5],
        [0.28, 0, 0, -7],
        [0.38, 0, 0, 6],
        [0.54, 0, 0, -8],
        [0.72, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [4.5, 17.5],
      run: [
        [0],
        [0.12, 0, -0.8],
        [0.2, 0, 0.2],
        [0.29, 0, -1],
        [0.4],
        [0.62, 0, -1.2],
        [0.8, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Scooter as ScooterIcon };
