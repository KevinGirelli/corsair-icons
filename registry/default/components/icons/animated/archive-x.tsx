"use client";
// Generated from icons/motion/archive-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArchiveX as ArchiveXStatic } from "@/registry/default/components/icons/archive-x";

export const ArchiveX = /* @__PURE__ */ createAnimatedIcon(ArchiveXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9.5, 17],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.26],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [9.5, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.15, 0.15, 0],
        [0.34, 0, 0, 0, 0.2],
        [0.48],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.1],
        [0.26, -1.1, 0, -3],
        [0.48, 1.1, 0, 3],
        [0.66, -0.4, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ArchiveX as ArchiveXIcon };
