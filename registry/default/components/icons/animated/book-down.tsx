"use client";
// Generated from icons/motion/book-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookDown as BookDownStatic } from "@/registry/default/components/icons/book-down";

export const BookDown = /* @__PURE__ */ createAnimatedIcon(BookDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 7],
      run: [
        [0],
        [0.2, 0, -0.4, 0, 1, 0.833],
        [0.42, 0, 1.6, 0, 1, 0.95],
        [0.62, 0, -0.2, 0, 1, 0.983],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.2, 0, -1.4, 0, 1.08, 1],
        [0.42, 0, 1.3, 0, 0.94, 1],
        [0.62, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.3],
        [0.46, 0, 0, 0, 1.04, 0.92],
        [0.66, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookDown as BookDownIcon };
