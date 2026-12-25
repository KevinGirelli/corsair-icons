"use client";
// Generated from icons/motion/clipboard-pen-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardPenLine as ClipboardPenLineStatic } from "@/registry/default/components/icons/clipboard-pen-line";

export const ClipboardPenLine = /* @__PURE__ */ createAnimatedIcon(ClipboardPenLineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [13, 18],
      run: [
        [0],
        [0.18, -1.1, 0.3, -4],
        [0.3, -1.1, 0.3, -4],
        [0.5, 0.8, -0.8, 4],
        [0.68, 0.3, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [8, 18],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.3, 0, 0, 0, 0.3, 0.3, 0],
        [0.32, 0, 0, 0, 0.4],
        [0.48, 0, 0, 0, 1.5, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 4],
      run: [
        [0],
        [0.4],
        [0.54, 0, -1],
        [0.68, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ClipboardPenLine as ClipboardPenLineIcon };
