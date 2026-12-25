"use client";
// Generated from icons/motion/book-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookPlus as BookPlusStatic } from "@/registry/default/components/icons/book-plus";

export const BookPlus = /* @__PURE__ */ createAnimatedIcon(BookPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 10],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.5],
        [0.4, 0, 0, 0, 1.25],
        [0.58, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.96, 1],
        [0.44, 0, 0, 0, 1.1, 1.02],
        [0.62, 0, 0, 0, 0.98, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { BookPlus as BookPlusIcon };
