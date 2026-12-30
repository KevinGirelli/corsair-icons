"use client";
// Generated from icons/motion/wind-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WindArrowUp as WindArrowUpStatic } from "@/registry/default/components/icons/wind-arrow-up";

export const WindArrowUp = /* @__PURE__ */ createAnimatedIcon(WindArrowUpStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [10, 10],
      run: [
        [0],
        [0.12, 0, -1.2, 3],
        [0.27, 0, 0.4],
        [0.42, 0, -2, -4],
        [0.57, 0, 0.6, 2],
        [0.76, 0, -2.6, 6],
        [0.9, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [2, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.95, 1],
        [0.27, 0.4],
        [0.42, 0, 0, 0, 0.91, 1],
        [0.57, 0.8],
        [0.76, -0.8, 0, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [2, 18],
      run: [
        [0],
        [0.12, 0.8],
        [0.27, -0.6],
        [0.42, 1.3],
        [0.57, -0.9],
        [0.76, 1.8],
        [0.9, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WindArrowUp as WindArrowUpIcon };
