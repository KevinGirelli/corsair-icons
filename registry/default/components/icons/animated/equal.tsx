"use client";
// Generated from icons/motion/equal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Equal as EqualStatic } from "@/registry/default/components/icons/equal";

export const Equal = /* @__PURE__ */ createAnimatedIcon(EqualStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.14, -1.5],
        [0.28],
        [0.42, 1.7, 0, 4],
        [0.56],
        [0.74, 0, 1, 0, 0.8, 1],
        [0.89, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.14],
        [0.28, -1.5],
        [0.42],
        [0.56, 1.7, 0, 4],
        [0.74, 0, -1, 0, 0.8, 1],
        [0.89, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Equal as EqualIcon };
