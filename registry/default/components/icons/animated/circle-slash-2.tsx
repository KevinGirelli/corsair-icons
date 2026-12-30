"use client";
// Generated from icons/motion/circle-slash-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleSlash2 as CircleSlash2Static } from "@/registry/default/components/icons/circle-slash-2";

export const CircleSlash2 = /* @__PURE__ */ createAnimatedIcon(CircleSlash2Static, {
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
        [0.14, 0, 0, -8, 0.92],
        [0.28, 0, 0, 5, 0.95],
        [0.42, 0, 0, -10, 0.88],
        [0.56, 0, 0, 6, 0.94],
        [0.75, 0, 0, -14, 0.86],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.96],
        [0.28, 0, 0, 0, 1.02],
        [0.42, 0, 0, 0, 0.91],
        [0.56, 0, 0, 0, 1.02],
        [0.75, 0, 0, 0, 0.97],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.42, 0, 0.5],
        [0.56],
        [0.75, 0, -1.2],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { CircleSlash2 as CircleSlash2Icon };
