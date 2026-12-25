"use client";
// Generated from icons/motion/file-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileHeart as FileHeartStatic } from "@/registry/default/components/icons/file-heart";

export const FileHeart = /* @__PURE__ */ createAnimatedIcon(FileHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [7, 21.9],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.78],
        [0.26, 0, 0, 0, 0.9],
        [0.4, 0, 0, 0, 1.02],
        [0.56, 0, 0, 0, 1.14],
        [0.7, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12],
        [0.26, 0.4, -0.6],
        [0.4, 0.9, -1.2],
        [0.56, 1.4, -1.8],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileHeart as FileHeartIcon };
