"use client";
// Generated from icons/motion/book-bookmark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookBookmark as BookBookmarkStatic } from "@/registry/default/components/icons/book-bookmark";

export const BookBookmark = /* @__PURE__ */ createAnimatedIcon(BookBookmarkStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.24, 0, 1.1],
        [0.36, 0, 1.1],
        [0.52, 0, -1.2],
        [0.7, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      origin: [13, 2],
      run: [
        [0],
        [0.24, 0, 0.25, 0, 1, 1.24],
        [0.36, 0, 0.25, 0, 1, 1.22],
        [0.46, 0, 0, 0, 1, 0.82],
        [0.6, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { BookBookmark as BookBookmarkIcon };
