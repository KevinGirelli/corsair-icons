"use client";
// Generated from icons/motion/star-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarOff as StarOffStatic } from "@/registry/default/components/icons/star-off";

export const StarOff = /* @__PURE__ */ createAnimatedIcon(StarOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [13, 8],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1, 0.6],
        [0.28],
        [0.42, 0, 0, 0, 1, 1, 0.55],
        [0.55],
        [0.74, 0.5, -0.5, 0, 1, 1, 0.3],
        [0.88, 0, 0, 0, 1, 1, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [11, 14],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1, 0.6],
        [0.28],
        [0.42, 0, 0, 0, 1, 1, 0.55],
        [0.55],
        [0.74, -0.5, 0.5, 0, 1, 1, 0.3],
        [0.88, 0, 0, 0, 1, 1, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 1.5],
        [0.28, 0, 0, -1.5],
        [0.42, 0, 0, 2.5],
        [0.55, 0, 0, -1],
        [0.74, 0, 0, 0, 0.91],
        [0.88, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { StarOff as StarOffIcon };
