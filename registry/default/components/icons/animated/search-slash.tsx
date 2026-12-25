"use client";
// Generated from icons/motion/search-slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SearchSlash as SearchSlashStatic } from "@/registry/default/components/icons/search-slash";

export const SearchSlash = /* @__PURE__ */ createAnimatedIcon(SearchSlashStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8.5, 13.5],
      run: [
        [0],
        [0.14, 0, 0, -38],
        [0.31, 0, 0, 36],
        [0.48, 0, 0, -38],
        [0.66, 0, 0, 28],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [21, 21],
      run: [
        [0],
        [0.17, 0, 0, 6],
        [0.34, 0, 0, -6],
        [0.51, 0, 0, 5],
        [0.69, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { SearchSlash as SearchSlashIcon };
