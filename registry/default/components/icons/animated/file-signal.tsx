"use client";
// Generated from icons/motion/file-signal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSignal as FileSignalStatic } from "@/registry/default/components/icons/file-signal";

export const FileSignal = /* @__PURE__ */ createAnimatedIcon(FileSignalStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.1, 0.7, 0, 0, 1, 1, 0],
        [0.28, -0.2],
        [0.42],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.1, 0.2, 0, 0, 1, 1, 0],
        [0.24, 0.2, 0, 0, 1, 1, 0],
        [0.42, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [8, 15],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.5],
        [0.38, 0, 0, 0, 0.5],
        [0.54, -0.2, 0, 0, 1.3],
        [0.7, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      run: [
        [0],
        [0.52],
        [0.59, 1.1],
        [0.67, -1.1],
        [0.75, 0.8],
        [0.84, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileSignal as FileSignalIcon };
