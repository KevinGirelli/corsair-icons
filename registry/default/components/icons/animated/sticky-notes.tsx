"use client";
// Generated from icons/motion/sticky-notes.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNotes as StickyNotesStatic } from "@/registry/default/components/icons/sticky-notes";

export const StickyNotes = /* @__PURE__ */ createAnimatedIcon(StickyNotesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [9, 8],
      run: [
        [0],
        [0.2, -0.5, 1, -6],
        [0.36, -0.5, 0.9, -5],
        [0.5, 0, -0.2, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.44],
        [0.56, 1, -1],
        [0.72, -0.2, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { StickyNotes as StickyNotesIcon };
