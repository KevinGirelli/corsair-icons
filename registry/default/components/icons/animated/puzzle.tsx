"use client";
// Generated from icons/motion/puzzle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Puzzle as PuzzleStatic } from "@/registry/default/components/icons/puzzle";

export const Puzzle = /* @__PURE__ */ createAnimatedIcon(PuzzleStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      run: [
        [0],
        [0.4, 1, -1, 8],
        [0.75, -0.3, 0.3],
        [1],
      ],
    },
  ],
});
export { Puzzle as PuzzleIcon };
