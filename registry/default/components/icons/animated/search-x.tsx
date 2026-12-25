"use client";
// Generated from icons/motion/search-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SearchX as SearchXStatic } from "@/registry/default/components/icons/search-x";

export const SearchX = /* @__PURE__ */ createAnimatedIcon(SearchXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 11],
      run: [
        [0],
        [0.14, 0, 0, 16],
        [0.3, 0, 0, -22],
        [0.62, 0, 0, -18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [11, 11],
      run: [
        [0],
        [0.14, 0, 0, -16],
        [0.3, 0, 0, 22],
        [0.62, 0, 0, 18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [21, 21],
      run: [
        [0],
        [0.14, 0, -0.8],
        [0.3, 0, 0.8],
        [0.44, 0, 0, -9],
        [0.6, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { SearchX as SearchXIcon };
