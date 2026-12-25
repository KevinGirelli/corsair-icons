"use client";
// Generated from icons/motion/clipboard-copy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardCopy as ClipboardCopyStatic } from "@/registry/default/components/icons/clipboard-copy";

export const ClipboardCopy = /* @__PURE__ */ createAnimatedIcon(ClipboardCopyStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      run: [
        [0],
        [0.2, 1.4],
        [0.4, -2.2],
        [0.6, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 4],
      run: [
        [0],
        [0.1],
        [0.24, 0, -1],
        [0.36, 0, -1],
        [0.5, 0, 0.5, 0, 1.06, 0.88],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ClipboardCopy as ClipboardCopyIcon };
