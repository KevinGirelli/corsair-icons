"use client";
// Generated from icons/motion/whole-word.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WholeWord as WholeWordStatic } from "@/registry/default/components/icons/whole-word";

export const WholeWord = /* @__PURE__ */ createAnimatedIcon(WholeWordStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 15],
      run: [
        [0],
        [0.18, -1.3, -0.7, -8],
        [0.3, -1.3, -0.7, -8],
        [0.46, 0, -1.9],
        [0.6, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2, 3],
      origin: [17, 15],
      run: [
        [0],
        [0.18, 1.3, -0.7, 8],
        [0.3, 1.3, -0.7, 8],
        [0.46, 0, -1.9],
        [0.6, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [4],
      origin: [12, 19],
      run: [
        [0],
        [0.18, 0, 1.3],
        [0.28, 0, 1.3],
        [0.42, 0, -1.3],
        [0.6, 0, 0.9],
        [0.76, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { WholeWord as WholeWordIcon };
