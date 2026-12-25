"use client";
// Generated from icons/motion/clipboard-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardPen as ClipboardPenStatic } from "@/registry/default/components/icons/clipboard-pen";

export const ClipboardPen = /* @__PURE__ */ createAnimatedIcon(ClipboardPenStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 1.4, -1.1, 5],
        [0.28, 0.1, 0.1],
        [0.42, 1.6, -0.9, 5],
        [0.56, -0.2, 0.3, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 6],
      run: [
        [0],
        [0.44],
        [0.58, 0, -1.1],
        [0.72, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ClipboardPen as ClipboardPenIcon };
