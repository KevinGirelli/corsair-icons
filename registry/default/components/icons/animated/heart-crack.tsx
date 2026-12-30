"use client";
// Generated from icons/motion/heart-crack.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartCrack as HeartCrackStatic } from "@/registry/default/components/icons/heart-crack";

export const HeartCrack = /* @__PURE__ */ createAnimatedIcon(HeartCrackStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12.4, 5.8],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.15, 1],
        [0.26, 0, 0, 0, 0.95, 1],
        [0.4, 0, 0, 0, 1.2, 1],
        [0.54, 0, 0, 0, 0.94, 1],
        [0.74, 0, 0, 0, 0.85, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 0.96],
        [0.26],
        [0.4, 0, 0, 0, 1.03, 0.93],
        [0.54],
        [0.74, 0, -1, -3],
        [0.88, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { HeartCrack as HeartCrackIcon };
