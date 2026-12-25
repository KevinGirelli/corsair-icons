"use client";
// Generated from icons/motion/book-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookLock as BookLockStatic } from "@/registry/default/components/icons/book-lock";

export const BookLock = /* @__PURE__ */ createAnimatedIcon(BookLockStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0, -1.4],
        [0.34, 0, -1.4],
        [0.46, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.36],
        [0.48, 0, 1],
        [0.66, 0, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [4, 22],
      run: [
        [0],
        [0.4],
        [0.54, 0, 0, 0, 0.98, 0.92],
        [0.72, 0, 0, 0, 1, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookLock as BookLockIcon };
