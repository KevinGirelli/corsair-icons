"use client";
// Generated from icons/motion/sticky-note-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNoteCheck as StickyNoteCheckStatic } from "@/registry/default/components/icons/sticky-note-check";

export const StickyNoteCheck = /* @__PURE__ */ createAnimatedIcon(StickyNoteCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [15, 19],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [17, 21],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.28, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 3],
      run: [
        [0],
        [0.2],
        [0.34, 0, -0.8, 6],
        [0.5, 0, -0.4, -3],
        [0.66, 0, 0, 2.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M21 17 17 21", opacity: "0" },
    ],
    [
      "path",
      { d: "M17 21 15 19", opacity: "0" },
    ],
  ],
});
export { StickyNoteCheck as StickyNoteCheckIcon };
