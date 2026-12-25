"use client";
// Generated from icons/motion/sticky-note.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNote as StickyNoteStatic } from "@/registry/default/components/icons/sticky-note";

export const StickyNote = /* @__PURE__ */ createAnimatedIcon(StickyNoteStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 3],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.9],
        [0.36, 0, 0, 0, 1, 1.05],
        [0.52, 0, 0, 0, 1, 0.94],
        [0.68, 0, 0, 0, 1, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 6],
      run: [
        [0],
        [0.1],
        [0.28, 0, 0, 0, 0.5],
        [0.5, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { StickyNote as StickyNoteIcon };
