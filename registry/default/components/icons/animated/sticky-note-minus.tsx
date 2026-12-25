"use client";
// Generated from icons/motion/sticky-note-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNoteMinus as StickyNoteMinusStatic } from "@/registry/default/components/icons/sticky-note-minus";

export const StickyNoteMinus = /* @__PURE__ */ createAnimatedIcon(StickyNoteMinusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 1.6],
        [0.4, -0.9],
        [0.6, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [3, 3],
      run: [
        [0],
        [0.18],
        [0.38, 0, 0, 0, 0.9],
        [0.62, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { StickyNoteMinus as StickyNoteMinusIcon };
