"use client";
// Generated from icons/motion/clipboard-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardPlus as ClipboardPlusStatic } from "@/registry/default/components/icons/clipboard-plus";

export const ClipboardPlus = /* @__PURE__ */ createAnimatedIcon(ClipboardPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 14],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.24, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.28, 0, 0, 0, 0.15, 0.15, 0],
        [0.3, 0, 0, 0, 0.2],
        [0.44, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.38],
        [0.5, 0, 0.8, 0, 1.06, 0.88],
        [0.68, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClipboardPlus as ClipboardPlusIcon };
