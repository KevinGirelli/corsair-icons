"use client";
// Generated from icons/motion/book-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookMinus as BookMinusStatic } from "@/registry/default/components/icons/book-minus";

export const BookMinus = /* @__PURE__ */ createAnimatedIcon(BookMinusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.24, 0, 2.4],
        [0.38, 0, 2.2],
        [0.56, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.08],
        [0.28, 0, 0, 0, 1.04, 0.88],
        [0.4, 0, 0, 0, 1.04, 0.89],
        [0.6, 0, 0, 0, 0.99, 1.04],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { BookMinus as BookMinusIcon };
