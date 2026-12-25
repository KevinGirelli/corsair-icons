"use client";
// Generated from icons/motion/square-bookmark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareBookmark as SquareBookmarkStatic } from "@/registry/default/components/icons/square-bookmark";

export const SquareBookmark = /* @__PURE__ */ createAnimatedIcon(SquareBookmarkStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 3],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.82],
        [0.34, 0, 0.25, 6, 1, 1.2],
        [0.46, 0, 0.1, 2, 1, 1.06],
        [0.6, 0, 0.25, 6, 1, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 3],
      run: [
        [0],
        [0.16],
        [0.34, 0, 0, 6],
        [0.46, 0, 0, 2],
        [0.6, 0, 0, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SquareBookmark as SquareBookmarkIcon };
