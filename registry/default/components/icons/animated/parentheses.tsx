"use client";
// Generated from icons/motion/parentheses.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Parentheses as ParenthesesStatic } from "@/registry/default/components/icons/parentheses";

export const Parentheses = /* @__PURE__ */ createAnimatedIcon(ParenthesesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 12],
      run: [
        [0],
        [0.12, -1, 0, -2],
        [0.22, -0.7],
        [0.33, -1.8, 0, -3],
        [0.43, -1.5],
        [0.56, -2.5, 0, -4, 1.05],
        [0.72, 1.7, 0, 0, 0.94, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [16, 12],
      run: [
        [0],
        [0.12, 1, 0, 2],
        [0.22, 0.7],
        [0.33, 1.8, 0, 3],
        [0.43, 1.5],
        [0.56, 2.5, 0, 4, 1.05],
        [0.72, -1.7, 0, 0, 0.94, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Parentheses as ParenthesesIcon };
