"use client";
// Generated from icons/motion/file-badge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileBadge as FileBadgeStatic } from "@/registry/default/components/icons/file-badge";

export const FileBadge = /* @__PURE__ */ createAnimatedIcon(FileBadgeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [6, 14],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.78],
        [0.36, 0, 0, 0, 0.78],
        [0.54, 0, 0, 0, 1.1],
        [0.7, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [6, 14],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.16, 0.95],
        [0.36, 0, 0, 0, 1.16, 0.95],
        [0.54, 0, 0, 0, 0.9, 1.04],
        [0.7, 0, 0, 0, 1.04, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.22, 0, 1.1],
        [0.36, 0, 1.1],
        [0.56, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { FileBadge as FileBadgeIcon };
