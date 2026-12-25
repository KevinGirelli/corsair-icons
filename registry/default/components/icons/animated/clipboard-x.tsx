"use client";
// Generated from icons/motion/clipboard-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardX as ClipboardXStatic } from "@/registry/default/components/icons/clipboard-x";

export const ClipboardX = /* @__PURE__ */ createAnimatedIcon(ClipboardXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 14],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.6],
        [0.4, 0, 0, 0, 1.25],
        [0.58, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [8, 6],
      run: [
        [0],
        [0.24],
        [0.42, 0, -0.6, -6],
        [0.52, 0, -0.6, -6],
        [0.66, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ClipboardX as ClipboardXIcon };
