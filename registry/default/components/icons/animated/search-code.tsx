"use client";
// Generated from icons/motion/search-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SearchCode as SearchCodeStatic } from "@/registry/default/components/icons/search-code";

export const SearchCode = /* @__PURE__ */ createAnimatedIcon(SearchCodeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [11, 11],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.72, 1],
        [0.2, 0, -1, 0, 1.06, 1],
        [0.3, 0.6, -0.8, 0, 0.72, 1],
        [0.41, 1.2, -1.7, 0, 1.06, 1],
        [0.52, 0.4, -0.6, 0, 0.72, 1],
        [0.64, -0.6, 0.6, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [21, 21],
      run: [
        [0],
        [0.11],
        [0.22, 0, 0, 3],
        [0.42, 0.3, -0.7, 6],
        [0.63, 0, 0, -4],
        [1],
      ],
      easing: ["linear", "", "", "", 0.5],
    },
  ],
});
export { SearchCode as SearchCodeIcon };
