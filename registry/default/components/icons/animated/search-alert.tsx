"use client";
// Generated from icons/motion/search-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SearchAlert as SearchAlertStatic } from "@/registry/default/components/icons/search-alert";

export const SearchAlert = /* @__PURE__ */ createAnimatedIcon(SearchAlertStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [21, 21],
      run: [
        [0],
        [0.17, 0, 0, -9],
        [0.38, 0, 0, 8],
        [0.54, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [11, 11],
      run: [
        [0],
        [0.2],
        [0.27, 0, 0, 0, 1.1],
        [0.4, 0, 0, 0, 0.92],
        [0.47, 0, 0, 0, 1.14],
        [0.55, 0, 0, 0, 0.92],
        [0.62, 0, 0, 0, 1.17],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SearchAlert as SearchAlertIcon };
