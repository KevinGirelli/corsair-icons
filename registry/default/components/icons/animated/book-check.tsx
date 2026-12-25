"use client";
// Generated from icons/motion/book-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookCheck as BookCheckStatic } from "@/registry/default/components/icons/book-check";

export const BookCheck = /* @__PURE__ */ createAnimatedIcon(BookCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [9, 9.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [11, 11.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.3, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [20, 22],
      run: [
        [0],
        [0.26, 0, 0, 0, 1.02, 0.95],
        [0.44, 0, -1.5, 4],
        [0.6, 0, 0, -1.5],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M15 7.5 11 11.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M11 11.5 9 9.5", opacity: "0" },
    ],
  ],
});
export { BookCheck as BookCheckIcon };
