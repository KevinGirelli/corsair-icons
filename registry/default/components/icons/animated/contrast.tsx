"use client";
// Generated from icons/motion/contrast.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Contrast as ContrastStatic } from "@/registry/default/components/icons/contrast";

export const Contrast = /* @__PURE__ */ createAnimatedIcon(ContrastStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 28],
        [0.28, 0, 0, -14],
        [0.42, 0, 0, 40],
        [0.56, 0, 0, -22],
        [0.76, 0, 0, 60, 0.93],
        [0.91, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.28, 0, 0.5],
        [0.42],
        [0.56, 0, 0.6],
        [0.76, 0, -1.1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { Contrast as ContrastIcon };
