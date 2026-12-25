"use client";
// Generated from icons/motion/book-a.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookA as BookAStatic } from "@/registry/default/components/icons/book-a";

export const BookA = /* @__PURE__ */ createAnimatedIcon(BookAStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 6],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.08, 0.86],
        [0.42, 0, 0, 0, 0.97, 1.09],
        [0.6, 0, 0, 0, 1.02, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [9.1, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.36, 0, 0, 0, 0.1, 1, 0],
        [0.38, 0, 0, 0, 0.16, 1],
        [0.56, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookA as BookAIcon };
