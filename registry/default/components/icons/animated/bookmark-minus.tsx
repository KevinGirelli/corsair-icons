"use client";
// Generated from icons/motion/bookmark-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookmarkMinus as BookmarkMinusStatic } from "@/registry/default/components/icons/bookmark-minus";

export const BookmarkMinus = /* @__PURE__ */ createAnimatedIcon(BookmarkMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0, 1],
        [0.26, 0, 0.8],
        [0.42, 0, 1.8],
        [0.54, 0, 1.8],
        [0.72, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16, 0, -1],
        [0.26, 0, -0.8],
        [0.42, 0, -1.6],
        [0.54, 0, -1.6],
        [0.72, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookmarkMinus as BookmarkMinusIcon };
