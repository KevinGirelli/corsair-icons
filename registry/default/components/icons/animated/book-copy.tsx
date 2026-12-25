"use client";
// Generated from icons/motion/book-copy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookCopy as BookCopyStatic } from "@/registry/default/components/icons/book-copy";

export const BookCopy = /* @__PURE__ */ createAnimatedIcon(BookCopyStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.22, 1, -1.3],
        [0.46, -0.5, 0.5],
        [0.64, 0.2, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.08],
        [0.28, -1, 1],
        [0.52, 0.3, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookCopy as BookCopyIcon };
