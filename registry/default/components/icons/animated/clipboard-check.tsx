"use client";
// Generated from icons/motion/clipboard-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardCheck as ClipboardCheckStatic } from "@/registry/default/components/icons/clipboard-check";

export const ClipboardCheck = /* @__PURE__ */ createAnimatedIcon(ClipboardCheckStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [9, 14],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [11, 16],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.28, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.24],
        [0.42, 0, 0, 6],
        [0.56, 0, 0, 5.5],
        [0.74, 0, 0, -3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M15 12 11 16", opacity: "0" },
    ],
    [
      "path",
      { d: "M11 16 9 14", opacity: "0" },
    ],
  ],
});
export { ClipboardCheck as ClipboardCheckIcon };
