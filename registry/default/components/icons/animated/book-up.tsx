"use client";
// Generated from icons/motion/book-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookUp as BookUpStatic } from "@/registry/default/components/icons/book-up";

export const BookUp = /* @__PURE__ */ createAnimatedIcon(BookUpStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.2, 0, 0.6, 0, 1, 0.833],
        [0.42, 0, -1.4, 0, 1, 1.067],
        [0.62, 0, 0.2, 0, 1, 0.967],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 7],
      run: [
        [0],
        [0.2, 0, 1.6, 0, 1.08, 1],
        [0.42, 0, -1.8, 0, 0.92, 1],
        [0.62, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.03, 0.95],
        [0.44, 0, 0, 0, 0.96, 1.08],
        [0.64, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { BookUp as BookUpIcon };
