"use client";
// Generated from icons/motion/search-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SearchCheck as SearchCheckStatic } from "@/registry/default/components/icons/search-check";

export const SearchCheck = /* @__PURE__ */ createAnimatedIcon(SearchCheckStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [11, 11],
      run: [
        [0],
        [0.12, 0, 1.3, 0, 0.95],
        [0.32, 0, -2, -6, 1.05],
        [0.44, 0, 1.2, 0, 0.95],
        [0.54, 0, 1, 0, 0.96],
        [0.7, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [11, 11],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.7, 0.7, 0],
        [0.44, 0, 1, 0, 0.7, 0.7, 0],
        [0.56, 0, 0.8, 0, 1.14],
        [0.7, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SearchCheck as SearchCheckIcon };
