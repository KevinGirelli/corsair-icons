"use client";
// Generated from icons/motion/book.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Book as BookStatic } from "@/registry/default/components/icons/book";

export const Book = /* @__PURE__ */ createAnimatedIcon(BookStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.84, 1.02],
        [0.48, 0, 0, 0, 1.06, 0.98],
        [0.66, 0, 0, 0, 0.97, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Book as BookIcon };
