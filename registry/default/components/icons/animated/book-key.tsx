"use client";
// Generated from icons/motion/book-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookKey as BookKeyStatic } from "@/registry/default/components/icons/book-key";

export const BookKey = /* @__PURE__ */ createAnimatedIcon(BookKeyStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 4],
      origin: [17, 10],
      run: [
        [0],
        [0.16, 0, -1.4],
        [0.28, 0, 0.6],
        [0.4, 0, 0.4, -6],
        [0.54, 0, 0.2, 5],
        [0.68, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.42],
        [0.56, -1.3],
        [0.72, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookKey as BookKeyIcon };
