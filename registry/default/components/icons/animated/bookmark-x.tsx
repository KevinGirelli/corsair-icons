"use client";
// Generated from icons/motion/bookmark-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookmarkX as BookmarkXStatic } from "@/registry/default/components/icons/bookmark-x";

export const BookmarkX = /* @__PURE__ */ createAnimatedIcon(BookmarkXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, -6],
        [0.28, 0, 0, 11],
        [0.38, 0, 0, 6],
        [0.54, 0, 0, 17],
        [0.64, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.28, 0, 0, -11],
        [0.38, 0, 0, -6],
        [0.54, 0, 0, -17],
        [0.64, 0, 0, -16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 1],
        [0.28, 0, 0, 0, 0.92, 1],
        [0.38, 0, 0, 0, 0.95, 1],
        [0.54, 0, 0, 0, 0.85, 1.03],
        [0.64, 0, 0, 0, 0.86, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { BookmarkX as BookmarkXIcon };
