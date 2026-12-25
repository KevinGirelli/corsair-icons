"use client";
// Generated from icons/motion/book-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookText as BookTextStatic } from "@/registry/default/components/icons/book-text";

export const BookText = /* @__PURE__ */ createAnimatedIcon(BookTextStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [4, 22],
      run: [
        [0],
        [0.22, 0, 0, -6],
        [0.46, 0, 0, -4.5],
        [0.66, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 12],
      run: [
        [0],
        [0.04, 0, 0, 0, 1, 1, 0],
        [0.176, 0, 0, 0, 0.1, 1, 0],
        [0.192, 0, 0, 0, 0.16, 1],
        [0.416, 0, 0, 0, 1.12, 1],
        [0.8],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.18],
        [0.22, 0, 0, 0, 1, 1, 0],
        [0.356, 0, 0, 0, 0.1, 1, 0],
        [0.372, 0, 0, 0, 0.16, 1],
        [0.596, 0, 0, 0, 1.12, 1],
        [0.98],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookText as BookTextIcon };
