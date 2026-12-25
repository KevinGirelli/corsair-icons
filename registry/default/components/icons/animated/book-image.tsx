"use client";
// Generated from icons/motion/book-image.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookImage as BookImageStatic } from "@/registry/default/components/icons/book-image";

export const BookImage = /* @__PURE__ */ createAnimatedIcon(BookImageStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [20, 17],
      run: [
        [0],
        [0.22, -0.2, 0, 0, 1, 0.62],
        [0.36, -0.2, 0, 0, 1, 0.62],
        [0.56, -0.2, -0.2, 0, 1, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, -0.8, 2.2],
        [0.38, -0.8, 2.2],
        [0.6, 0.3, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { BookImage as BookImageIcon };
