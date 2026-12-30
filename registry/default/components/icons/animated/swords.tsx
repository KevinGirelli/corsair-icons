"use client";
// Generated from icons/motion/swords.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Swords as SwordsStatic } from "@/registry/default/components/icons/swords";

export const Swords = /* @__PURE__ */ createAnimatedIcon(SwordsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 1.1, 1.1],
        [0.26, -0.3, -0.3],
        [0.41, 1.3, 1.3],
        [0.55, -0.3, -0.3],
        [0.72, 0, -1.2],
        [0.88, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2, 5, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -0.4, 0.4],
        [0.26, 0.3, -0.3],
        [0.41, -0.4, 0.4],
        [0.55, 0.3, -0.3],
        [0.72, 0, -1.2],
        [0.88, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -2],
        [0.26, 0, 0, 1],
        [0.41, 0, 0, 3],
        [0.55],
        [0.72, 0, 0, 6.5],
        [0.88, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Swords as SwordsIcon };
