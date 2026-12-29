"use client";
// Generated from icons/motion/helicopter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Helicopter as HelicopterStatic } from "@/registry/default/components/icons/helicopter";

export const Helicopter = /* @__PURE__ */ createAnimatedIcon(HelicopterStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [14, 3],
      run: [
        [0],
        [0.07, 0, 0, 4, 0.9, 1],
        [0.15, 0, 0, -4, 1.1, 1],
        [0.24, 0, 0, 6, 0.9, 1],
        [0.33, 0, 0, -6, 1.08, 1],
        [0.48, 0, 0, 7, 0.9, 1],
        [0.66, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [14, 21],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.01, 0.97],
        [0.36, 0, -1.1, 2],
        [0.49, 0, 0.2, -1],
        [0.66, 0, -2.2, -5],
        [0.84, 0, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4],
      origin: [2, 13],
      run: [
        [0],
        [0.14, 0, 0, 8],
        [0.28, 0, 0, -8],
        [0.43, 0, 0, 8],
        [0.6, 0, 0, -8],
        [0.78, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { Helicopter as HelicopterIcon };
