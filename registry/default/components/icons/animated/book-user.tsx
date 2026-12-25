"use client";
// Generated from icons/motion/book-user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookUser as BookUserStatic } from "@/registry/default/components/icons/book-user";

export const BookUser = /* @__PURE__ */ createAnimatedIcon(BookUserStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, -1.2, -0.3],
        [0.34, 1.2, -0.3],
        [0.44, -1.2, 0.2],
        [0.66, 1, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.14, -0.5],
        [0.36, 0.6],
        [0.46, -0.5, 0, 0, 1, 0.9],
        [0.68, 0.5, 0, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { BookUser as BookUserIcon };
