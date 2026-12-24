"use client";
// Generated from icons/motion/swatch-book.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SwatchBook as SwatchBookStatic } from "@/registry/default/components/icons/swatch-book";

export const SwatchBook = /* @__PURE__ */ createAnimatedIcon(SwatchBookStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 17],
      run: [
        [0],
        [0.258, 0, 0, 6],
        [0.5332, 0, 0, -1],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [7, 17],
      run: [
        [0],
        [0.27, 0, 0, 11],
        [0.36, 0, 0, 11],
        [0.66, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SwatchBook as SwatchBookIcon };
