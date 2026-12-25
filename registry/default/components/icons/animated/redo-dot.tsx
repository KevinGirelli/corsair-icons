"use client";
// Generated from icons/motion/redo-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RedoDot as RedoDotStatic } from "@/registry/default/components/icons/redo-dot";

export const RedoDot = /* @__PURE__ */ createAnimatedIcon(RedoDotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 18],
      run: [
        [0],
        [0.16, -1.8, -2.8],
        [0.28, -1.8, -2.4],
        [0.4, 0, 1.2, 0, 1.3, 0.8],
        [0.62, 0, 1.2, 0, 1.3, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 17],
      run: [
        [0],
        [0.24, 0, -1, -9],
        [0.46, 0, 2.4, 8],
        [0.6, 0, 0, 22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { RedoDot as RedoDotIcon };
