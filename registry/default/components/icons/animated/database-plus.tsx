"use client";
// Generated from icons/motion/database-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DatabasePlus as DatabasePlusStatic } from "@/registry/default/components/icons/database-plus";

export const DatabasePlus = /* @__PURE__ */ createAnimatedIcon(DatabasePlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 3, 4],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.95],
        [0.25],
        [0.37, 0, 0, 0, 1, 0.93],
        [0.5, 0, 0, 0, 1, 0.98],
        [0.66, 0, 0, 0, 1, 1.12],
        [0.78, 0, 0, 2, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [5],
      origin: [12, 5],
      run: [
        [0],
        [0.13, 0, 0.85, 0, 1, 0.95],
        [0.25],
        [0.37, 0, 1.19, 0, 1, 0.93],
        [0.5, 0, 0.34, 0, 1, 0.98],
        [0.66, 0, -2.04, 0, 1, 1.12],
        [0.78, 0.629, -1.009, 5, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 2],
      origin: [19, 19],
      run: [
        [0],
        [0.12, 0.3, 0.9, -12],
        [0.24, 0.3, 0.3, 8],
        [0.36, 0.5, 0.9, -14],
        [0.5, 0.3, 0.3, 8],
        [0.67, 1.2, 0.9, 20],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { DatabasePlus as DatabasePlusIcon };
