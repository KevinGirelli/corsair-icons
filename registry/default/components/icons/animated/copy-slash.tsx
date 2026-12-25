"use client";
// Generated from icons/motion/copy-slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CopySlash as CopySlashStatic } from "@/registry/default/components/icons/copy-slash";

export const CopySlash = /* @__PURE__ */ createAnimatedIcon(CopySlashStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 15],
      run: [
        [0],
        [0.1],
        [0.26, 0.8, 0.8, 45, 0.88],
        [0.35, -0.6, -0.6, 30, 0.92],
        [0.44, -0.6, -0.6, 45, 0.88],
        [0.62, 0, 0, 45, 0.88],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 0.75, 0.75],
        [0.22, 0.75, 0.75],
        [0.38, -1.9, -1.9],
        [0.62, -1.6, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.26, 0.8, 0.8],
        [0.35, -0.6, -0.6],
        [0.44, -0.6, -0.6],
        [0.62],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CopySlash as CopySlashIcon };
