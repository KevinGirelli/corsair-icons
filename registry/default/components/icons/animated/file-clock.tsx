"use client";
// Generated from icons/motion/file-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileClock as FileClockStatic } from "@/registry/default/components/icons/file-clock";

export const FileClock = /* @__PURE__ */ createAnimatedIcon(FileClockStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [8, 16],
      run: [
        [0],
        [0.1, -1, 0, -8],
        [0.22, 0.7, 0, 8],
        [0.34, -0.9, 0, -7],
        [0.46, 0.5, 0, 5],
        [0.6, -0.3, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [20, 22],
      run: [
        [0],
        [0.06],
        [0.22, 1, -0.4, 3],
        [0.46, 0.8, 0, 2.5],
        [0.66, -0.2, 0, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileClock as FileClockIcon };
