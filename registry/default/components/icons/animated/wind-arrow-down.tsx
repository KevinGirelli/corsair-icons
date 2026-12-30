"use client";
// Generated from icons/motion/wind-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WindArrowDown as WindArrowDownStatic } from "@/registry/default/components/icons/wind-arrow-down";

export const WindArrowDown = /* @__PURE__ */ createAnimatedIcon(WindArrowDownStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [10, 6],
      run: [
        [0],
        [0.15, 0, -1, -4],
        [0.32, 0, 0.3, 3],
        [0.48, 0, -1.6, -7],
        [0.64, 0, 0.4, 4],
        [0.82, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [2, 14],
      run: [
        [0],
        [0.15, -0.6],
        [0.32, 1.2],
        [0.48, -1],
        [0.64, 1.7],
        [0.82, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [2, 18],
      run: [
        [0],
        [0.21, -0.5],
        [0.38, 1],
        [0.54, -1.3],
        [0.7, 1.4],
        [0.88, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WindArrowDown as WindArrowDownIcon };
