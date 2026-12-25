"use client";
// Generated from icons/motion/book-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookAlert as BookAlertStatic } from "@/registry/default/components/icons/book-alert";

export const BookAlert = /* @__PURE__ */ createAnimatedIcon(BookAlertStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 0, -1.1],
        [0.24, 0, -1],
        [0.36, 0, 0.6],
        [0.5, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.1],
        [0.24, 0, -1.2],
        [0.38],
        [0.5, 0, -0.4],
        [0.62, 0, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.34],
        [0.48, 0, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BookAlert as BookAlertIcon };
