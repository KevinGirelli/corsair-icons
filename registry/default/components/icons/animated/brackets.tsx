"use client";
// Generated from icons/motion/brackets.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Brackets as BracketsStatic } from "@/registry/default/components/icons/brackets";

export const Brackets = /* @__PURE__ */ createAnimatedIcon(BracketsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 21],
      run: [
        [0],
        [0.13, 1.5],
        [0.26, -1.3, 0, -3],
        [0.39, 1.6],
        [0.51, 1.7],
        [0.66, -2.2, 0, -7],
        [0.81, 0.4, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [20, 21],
      run: [
        [0],
        [0.13, 1.2, 0, 3],
        [0.26, -1.5],
        [0.39, 0.6, 0, 2],
        [0.51, -1.7],
        [0.66, 2.2, 0, 7],
        [0.81, -0.4, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Brackets as BracketsIcon };
