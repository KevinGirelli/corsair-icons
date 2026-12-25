"use client";
// Generated from icons/motion/bookmark-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookmarkCheck as BookmarkCheckStatic } from "@/registry/default/components/icons/bookmark-check";

export const BookmarkCheck = /* @__PURE__ */ createAnimatedIcon(BookmarkCheckStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.14, 0, -0.9],
        [0.28, 0, 1.8],
        [0.58, 0, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [1],
      origin: [11, 12],
      run: [
        [0],
        [0.28, 0, 0.3],
        [0.38, 0, 0.4, 12],
        [0.48, 0, 0.4, -5],
        [0.58, 0, 0.4, 8],
        [0.74, 0, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookmarkCheck as BookmarkCheckIcon };
