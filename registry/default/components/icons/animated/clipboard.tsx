"use client";
// Generated from icons/motion/clipboard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clipboard as ClipboardStatic } from "@/registry/default/components/icons/clipboard";

export const Clipboard = /* @__PURE__ */ createAnimatedIcon(ClipboardStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, 0.6],
        [0.42],
        [0.52],
        [0.62, 0, 1, 0, 1.02, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.18, 0, -1.2, -7],
        [0.38, 0, -1.2, -7],
        [0.54, 0, 0.8, 0, 1.08, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Clipboard as ClipboardIcon };
