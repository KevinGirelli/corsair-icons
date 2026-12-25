"use client";
// Generated from icons/motion/clipboard-type.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardType as ClipboardTypeStatic } from "@/registry/default/components/icons/clipboard-type";

export const ClipboardType = /* @__PURE__ */ createAnimatedIcon(ClipboardTypeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4],
      origin: [12, 14],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.01, 1.25],
        [0.48, 0, 0, 0, 1.22, 0.98],
        [0.66, 0, 0, 0, 0.98, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.24],
        [0.36, 0, -1],
        [0.54, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClipboardType as ClipboardTypeIcon };
