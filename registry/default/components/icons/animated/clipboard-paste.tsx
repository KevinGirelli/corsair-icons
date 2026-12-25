"use client";
// Generated from icons/motion/clipboard-paste.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardPaste as ClipboardPasteStatic } from "@/registry/default/components/icons/clipboard-paste";

export const ClipboardPaste = /* @__PURE__ */ createAnimatedIcon(ClipboardPasteStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 14],
      run: [
        [0],
        [0.2, -0.4, 0, 0, 0.86, 1],
        [0.44, 2, 0, 0, 0.94, 1],
        [0.62, -0.2, 0, 0, 0.98, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [21, 14],
      run: [
        [0],
        [0.2, -1.8, 0, 0, 1, 1.08],
        [0.44, 1.4, 0, 0, 1, 0.92],
        [0.62, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1, 3, 4],
      origin: [4, 22],
      run: [
        [0],
        [0.22],
        [0.42, 1],
        [0.6, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClipboardPaste as ClipboardPasteIcon };
