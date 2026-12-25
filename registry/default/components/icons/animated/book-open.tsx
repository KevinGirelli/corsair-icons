"use client";
// Generated from icons/motion/book-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookOpen as BookOpenStatic } from "@/registry/default/components/icons/book-open";

export const BookOpen = /* @__PURE__ */ createAnimatedIcon(BookOpenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.2, 0, -1.3],
        [0.44, 0, 0.6],
        [0.62, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.84, 1],
        [0.44, 0, 0, 0, 1.07, 1],
        [0.62, 0, 0, 0, 0.96, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { BookOpen as BookOpenIcon };
