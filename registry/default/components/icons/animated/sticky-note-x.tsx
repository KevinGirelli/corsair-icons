"use client";
// Generated from icons/motion/sticky-note-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNoteX as StickyNoteXStatic } from "@/registry/default/components/icons/sticky-note-x";

export const StickyNoteX = /* @__PURE__ */ createAnimatedIcon(StickyNoteXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 16],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.2],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [21, 16],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.28, 0, 0, 0, 0.15, 0.15, 0],
        [0.3, 0, 0, 0, 0.2],
        [0.4],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 2],
      origin: [10, 10],
      run: [
        [0],
        [0.26],
        [0.42, 0, 0, -6, 0.84],
        [0.54, 0, 0, -4, 0.87],
        [0.72, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { StickyNoteX as StickyNoteXIcon };
