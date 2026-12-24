"use client";
// Generated from icons/motion/brush-cleaning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BrushCleaning as BrushCleaningStatic } from "@/registry/default/components/icons/brush-cleaning";

export const BrushCleaning = /* @__PURE__ */ createAnimatedIcon(BrushCleaningStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 2],
      run: [
        [0],
        [0.2, 0, 0, 7],
        [0.46, 0, 0, -7],
        [0.7, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 2, 3],
      origin: [12, 14],
      run: [
        [0],
        [0.14, 0, 0, -4],
        [0.34, 0, 0, 6],
        [0.6, 0, 0, -6],
        [0.8, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BrushCleaning as BrushCleaningIcon };
