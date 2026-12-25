"use client";
// Generated from icons/motion/letters.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Letters as LettersStatic } from "@/registry/default/components/icons/letters";

export const Letters = /* @__PURE__ */ createAnimatedIcon(LettersStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [12, 10],
      run: [
        [0],
        [0.18, 0, 1.3],
        [0.24, 0, 1.3],
        [0.4, 0, -1.9, 8],
        [0.5, 0, -1.7, -5],
        [0.62, 0, 1.2],
        [0.78, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [2],
      origin: [3, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.84],
        [0.24, 0, 0, 0, 1, 0.84],
        [0.34, 0, 0, 0, 1, 1.08],
        [0.54],
        [0.65, 0, 0, 0, 1, 0.86],
        [0.8, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [18, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.84],
        [0.24, 0, 0, 0, 1, 0.84],
        [0.34, 0, 0, 0, 1, 1.08],
        [0.54],
        [0.65, 0, 0, 0, 1, 0.86],
        [0.8, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Letters as LettersIcon };
