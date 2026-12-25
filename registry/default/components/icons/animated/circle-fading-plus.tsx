"use client";
// Generated from icons/motion/circle-fading-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleFadingPlus as CircleFadingPlusStatic } from "@/registry/default/components/icons/circle-fading-plus";

export const CircleFadingPlus = /* @__PURE__ */ createAnimatedIcon(CircleFadingPlusStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4, 5, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 75],
        [0.31, 0, 0, 50],
        [0.44, 0, 0, 25],
        [0.57],
        [0.68, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.54],
        [0.6, 0, 0, 16],
        [0.67, 0, 0, -16],
        [0.74, 0, 0, 13],
        [0.81, 0, 0, -9],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.5],
    },
  ],
});
export { CircleFadingPlus as CircleFadingPlusIcon };
