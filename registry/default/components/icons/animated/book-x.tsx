"use client";
// Generated from icons/motion/book-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookX as BookXStatic } from "@/registry/default/components/icons/book-x";

export const BookX = /* @__PURE__ */ createAnimatedIcon(BookXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      run: [
        [0],
        [0.12, -1.4],
        [0.26, 1.4],
        [0.4, -1.1],
        [0.54, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [4, 12],
      run: [
        [0],
        [0.4],
        [0.56, 0, 0, 0, 0.88, 1.01],
        [0.74, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookX as BookXIcon };
