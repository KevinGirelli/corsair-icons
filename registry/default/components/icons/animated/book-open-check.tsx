"use client";
// Generated from icons/motion/book-open-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookOpenCheck as BookOpenCheckStatic } from "@/registry/default/components/icons/book-open-check";

export const BookOpenCheck = /* @__PURE__ */ createAnimatedIcon(BookOpenCheckStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [16, 12],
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
      parts: [3],
      origin: [18, 14],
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
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 0.88, 1],
        [0.48, 0, 0, 0, 1.02, 1],
        [0.6, 0, 0, 0, 0.92, 1],
        [0.72, 0, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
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
      { d: "M22 10 18 14", opacity: "0" },
    ],
    [
      "path",
      { d: "M18 14 16 12", opacity: "0" },
    ],
  ],
});
export { BookOpenCheck as BookOpenCheckIcon };
