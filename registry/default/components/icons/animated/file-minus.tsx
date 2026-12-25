"use client";
// Generated from icons/motion/file-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileMinus as FileMinusStatic } from "@/registry/default/components/icons/file-minus";

export const FileMinus = /* @__PURE__ */ createAnimatedIcon(FileMinusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.18, 0, -1.4],
        [0.36, 0, 2.8],
        [0.5, 0, 2.8],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.24],
        [0.38, 0, 0, 0, 1.05, 0.88],
        [0.5, 0, 0, 0, 1.05, 0.88],
        [0.7, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileMinus as FileMinusIcon };
