"use client";
// Generated from icons/motion/search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Search as SearchStatic } from "@/registry/default/components/icons/search";

export const Search = /* @__PURE__ */ createAnimatedIcon(SearchStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 1.6, -0.8],
        [0.28, 0.4, 1.7],
        [0.42, -1.7, 0.5],
        [0.56, -0.3, -0.9],
        [0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [16.657, 16.657],
      run: [
        [0],
        [0.5],
        [0.67, 0, 0, 0, 1.13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
  tone: [1],
});
export { Search as SearchIcon };
