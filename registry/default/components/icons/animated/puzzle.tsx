"use client";
// Generated from icons/motion/puzzle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Puzzle as PuzzleStatic } from "@/registry/default/components/icons/puzzle";

export const Puzzle = /* @__PURE__ */ createAnimatedIcon(PuzzleStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(4.1667%, -4.1667%) rotate(8deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(-1.25%, 1.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Puzzle as PuzzleIcon };
