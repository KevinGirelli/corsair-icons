"use client";
// Generated from icons/motion/sticky-note-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StickyNotePlus as StickyNotePlusStatic } from "@/registry/default/components/icons/sticky-note-plus";

export const StickyNotePlus = /* @__PURE__ */ createAnimatedIcon(StickyNotePlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [18, 18],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.45],
        [0.42, 0, 0, 0, 1.2],
        [0.6, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [18, 6],
      run: [
        [0],
        [0.2],
        [0.42, 0, 0, 0, 0.45],
        [0.56, 0, 0, 0, 0.5],
        [0.74, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24],
        [0.42, -0.9, -0.9],
        [0.62, 0.2, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { StickyNotePlus as StickyNotePlusIcon };
