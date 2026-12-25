"use client";
// Generated from icons/motion/book-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookHeart as BookHeartStatic } from "@/registry/default/components/icons/book-heart";

export const BookHeart = /* @__PURE__ */ createAnimatedIcon(BookHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.8],
        [0.42, 0, -0.2, 0, 1.17],
        [0.54, 0, -0.2, 0, 1.17],
        [0.7, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.03, 0.91],
        [0.44, 0, 0, 0, 0.98, 1.08],
        [0.56, 0, 0, 0, 0.98, 1.07],
        [0.72, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BookHeart as BookHeartIcon };
