"use client";
// Generated from icons/motion/book-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookSearch as BookSearchStatic } from "@/registry/default/components/icons/book-search";

export const BookSearch = /* @__PURE__ */ createAnimatedIcon(BookSearchStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [17, 18],
      run: [
        [0],
        [0.16, -0.9, -1.4],
        [0.32, -1.1, 0.1],
        [0.46, 0.2, 0.9],
        [0.6],
        [0.74, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [3, 3],
      run: [
        [0],
        [0.56],
        [0.7, -1, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookSearch as BookSearchIcon };
