"use client";
// Generated from icons/motion/bookmark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bookmark as BookmarkStatic } from "@/registry/default/components/icons/bookmark";

export const Bookmark = /* @__PURE__ */ createAnimatedIcon(BookmarkStatic, {
  duration: 550,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1650,
  rests: true,
  tracks: [
    {
      origin: [12, 3],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.95, 1.15],
        [0.52, 0, 0, 0, 1.05, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Bookmark as BookmarkIcon };
