"use client";
// Generated from icons/motion/circle-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePlus as CirclePlusStatic } from "@/registry/default/components/icons/circle-plus";

export const CirclePlus = /* @__PURE__ */ createAnimatedIcon(CirclePlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.8, 1],
        [0.28, 0, 0, 0, 1.5, 1],
        [0.38, 0, 0, 0, 1.45, 1],
        [0.52, 0, 0, 0, 0.8, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.1],
        [0.28, 0, 0, 0, 1, 0.8],
        [0.38, 0, 0, 0, 1, 0.8],
        [0.56, 0, 0, 0, 1, 1.5],
        [0.66, 0, 0, 0, 1, 1.45],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.3, 0, 0, 0, 1.08, 0.94],
        [0.4, 0, 0, 0, 1.06, 0.95],
        [0.58, 0, 0, 0, 0.94, 1.08],
        [0.68, 0, 0, 0, 0.95, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CirclePlus as CirclePlusIcon };
