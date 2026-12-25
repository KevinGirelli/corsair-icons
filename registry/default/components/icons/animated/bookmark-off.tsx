"use client";
// Generated from icons/motion/bookmark-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookmarkOff as BookmarkOffStatic } from "@/registry/default/components/icons/bookmark-off";

export const BookmarkOff = /* @__PURE__ */ createAnimatedIcon(BookmarkOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, -1.2, -1.2],
        [0.27, 1.2, 1.2],
        [0.41, -1.2, -1.2],
        [0.56, 1.2, 1.2],
        [0.72, 1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12],
        [0.27, 0.4, 0.4],
        [0.41, -0.4, -0.4],
        [0.58, -1.2, 1.2],
        [0.72, -0.9, 0.9],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [19, 13],
      run: [
        [0],
        [0.12],
        [0.27, 0.4, 0.4],
        [0.41, -0.4, -0.4],
        [0.58, 1.4, -1.2, 7],
        [0.72, 1.1, -0.9, 4],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookmarkOff as BookmarkOffIcon };
