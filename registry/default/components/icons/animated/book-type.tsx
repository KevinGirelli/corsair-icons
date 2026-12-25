"use client";
// Generated from icons/motion/book-type.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookType as BookTypeStatic } from "@/registry/default/components/icons/book-type";

export const BookType = /* @__PURE__ */ createAnimatedIcon(BookTypeStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 9.5],
      run: [
        [0],
        [0.22, 0, -0.2, 0, 1.13],
        [0.4, 0, 0.4, 0, 0.84],
        [0.56, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 22],
      run: [
        [0],
        [0.32],
        [0.46, 0, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookType as BookTypeIcon };
