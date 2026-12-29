"use client";
// Generated from icons/motion/database-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DatabaseSearch as DatabaseSearchStatic } from "@/registry/default/components/icons/database-search";

export const DatabaseSearch = /* @__PURE__ */ createAnimatedIcon(DatabaseSearchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 5],
        [0.27, 0, 0, -5],
        [0.41, 0, 0, 0, 1, 0.96],
        [0.52, 0, -1.6],
        [0.62, 0, 0.2, 0, 1, 0.96],
        [0.73, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [5],
      origin: [12, 5],
      run: [
        [0],
        [0.13, 1.482, 0.065, 8],
        [0.27, -1.482, 0.065, -8],
        [0.41, 0, 0.68, 0, 1, 0.96],
        [0.52, 0, -1.6],
        [0.62, 0, 0.88, 0, 1, 0.96],
        [0.73, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1, 4],
      origin: [18, 18],
      run: [
        [0],
        [0.13, 0.9, 0.3, 8],
        [0.27, -0.4, 0.4, -6],
        [0.41, 0.6, 0.6, 0, 1.12],
        [0.52, 0.8, 1.2],
        [0.62, 0.8, 0.5],
        [0.73, 0.8, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { DatabaseSearch as DatabaseSearchIcon };
