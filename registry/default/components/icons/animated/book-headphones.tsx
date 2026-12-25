"use client";
// Generated from icons/motion/book-headphones.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookHeadphones as BookHeadphonesStatic } from "@/registry/default/components/icons/book-headphones";

export const BookHeadphones = /* @__PURE__ */ createAnimatedIcon(BookHeadphonesStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 13],
      run: [
        [0],
        [0.16, -0.7, 0.6, -6],
        [0.34, 0.7, 0.6, 6],
        [0.52, -0.6, 0.8, -5],
        [0.68, 0.3, 0.3, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.1],
        [0.24, 0, 0, 0, 1.03, 0.92],
        [0.4, 0, 0, 0, 1, 1.01],
        [0.56, 0, 0, 0, 1.03, 0.92],
        [0.7, 0, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BookHeadphones as BookHeadphonesIcon };
