"use client";
// Generated from icons/motion/clipboard-list.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardList as ClipboardListStatic } from "@/registry/default/components/icons/clipboard-list";

export const ClipboardList = /* @__PURE__ */ createAnimatedIcon(ClipboardListStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.1632, 1.1],
        [0.3536, -0.3],
        [0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.24],
        [0.4032, 1.1],
        [0.5936, -0.3],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.036, 0, 0, 0, 1, 1, 0],
        [0.1872, 0, 0, 0, 0.1, 1, 0],
        [0.2016, 0, 0, 0, 0.16, 1],
        [0.432, 0, 0, 0, 1.12, 1],
        [0.72],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.276, 0, 0, 0, 1, 1, 0],
        [0.4272, 0, 0, 0, 0.1, 1, 0],
        [0.4416, 0, 0, 0, 0.16, 1],
        [0.672, 0, 0, 0, 1.12, 1],
        [0.96],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ClipboardList as ClipboardListIcon };
