"use client";
// Generated from icons/motion/book-up-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookUp2 as BookUp2Static } from "@/registry/default/components/icons/book-up-2";

export const BookUp2 = /* @__PURE__ */ createAnimatedIcon(BookUp2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.3, 0, -1.5],
        [0.5, 0, -0.8],
        [0.68, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.14],
        [0.24, 0, 0.6],
        [0.46, 0, -1.1],
        [0.7, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 22],
      run: [
        [0],
        [0.22],
        [0.5, 0, 0, 0, 0.97, 1.08],
        [0.68, 0, 0, 0, 1.02, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BookUp2 as BookUp2Icon };
