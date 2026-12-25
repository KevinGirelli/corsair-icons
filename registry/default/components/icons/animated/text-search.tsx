"use client";
// Generated from icons/motion/text-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextSearch as TextSearchStatic } from "@/registry/default/components/icons/text-search";

export const TextSearch = /* @__PURE__ */ createAnimatedIcon(TextSearchStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [17, 15],
      run: [
        [0],
        [0.2, -2.6, -2.2],
        [0.34, -2.8, -2, -8],
        [0.52, -2.6, 2.6],
        [0.68, -2.8, 2.6, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.2, 1],
        [0.42, 0, 0, 0, 0.2, 1],
        [0.56, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.4],
        [0.52, 0, 0, 0, 0.2, 1],
        [0.78, 0, 0, 0, 0.2, 1],
        [1],
      ],
      easing: ["linear", "", "", 0.7],
    },
  ],
});
export { TextSearch as TextSearchIcon };
