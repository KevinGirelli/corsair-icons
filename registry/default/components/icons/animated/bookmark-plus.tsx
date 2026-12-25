"use client";
// Generated from icons/motion/bookmark-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookmarkPlus as BookmarkPlusStatic } from "@/registry/default/components/icons/bookmark-plus";

export const BookmarkPlus = /* @__PURE__ */ createAnimatedIcon(BookmarkPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 10],
      run: [
        [0, 0, 0, -90],
        [0.12, 0, -0.7, -90],
        [0.28, 0, 1.7, -90],
        [0.36, 0, 1.9, -90],
        [0.58, 0, -0.9, -20],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 3],
      run: [
        [0],
        [0.26],
        [0.36, 0, 0, 0, 0.97, 1.08],
        [0.54, 0, 0, 0, 1.03, 0.93],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookmarkPlus as BookmarkPlusIcon };
