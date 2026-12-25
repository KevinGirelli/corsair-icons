"use client";
// Generated from icons/motion/book-open-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookOpenText as BookOpenTextStatic } from "@/registry/default/components/icons/book-open-text";

export const BookOpenText = /* @__PURE__ */ createAnimatedIcon(BookOpenTextStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [6, 12],
      run: [
        [0],
        [0.03, 0, 0, 0, 1, 1, 0],
        [0.12, 0, 0, 0, 0.1, 1, 0],
        [0.132, 0, 0, 0, 0.16, 1],
        [0.276, 0, 0, 0, 1.12, 1],
        [0.6],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [6, 12],
      run: [
        [0],
        [0.12],
        [0.15, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.1, 1, 0],
        [0.252, 0, 0, 0, 0.16, 1],
        [0.396, 0, 0, 0, 1.12, 1],
        [0.72],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [16, 12],
      run: [
        [0],
        [0.26],
        [0.29, 0, 0, 0, 1, 1, 0],
        [0.38, 0, 0, 0, 0.1, 1, 0],
        [0.392, 0, 0, 0, 0.16, 1],
        [0.536, 0, 0, 0, 1.12, 1],
        [0.86],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [16, 12],
      run: [
        [0],
        [0.38],
        [0.41, 0, 0, 0, 1, 1, 0],
        [0.5, 0, 0, 0, 0.1, 1, 0],
        [0.512, 0, 0, 0, 0.16, 1],
        [0.656, 0, 0, 0, 1.12, 1],
        [0.98],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.92, 1],
        [0.56, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookOpenText as BookOpenTextIcon };
