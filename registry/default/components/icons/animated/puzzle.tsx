"use client";
// Generated from icons/motion/puzzle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Puzzle as PuzzleStatic } from "@/registry/default/components/icons/puzzle";

export const Puzzle = /* @__PURE__ */ createAnimatedIcon(PuzzleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, -1, -14],
        [0.42, 0, -1, 12],
        [0.56, 0, -1.4],
        [0.7, 0, 0.8, 0, 1.05, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Puzzle as PuzzleIcon };
