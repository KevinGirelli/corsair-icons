"use client";
// Generated from icons/motion/sticky-note-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNoteOff as StickyNoteOffStatic } from "@/registry/default/components/icons/sticky-note-off";

export const StickyNoteOff = /* @__PURE__ */ createAnimatedIcon(StickyNoteOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.3],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.3, -1.2, 1.2],
        [0.44, -1.2, 1.2],
        [0.62, 0.2, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.1],
        [0.3, 1.2, -1.2],
        [0.44, 1.2, -1.2],
        [0.62, -0.2, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { StickyNoteOff as StickyNoteOffIcon };
