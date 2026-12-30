"use client";
// Generated from icons/motion/wine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wine as WineStatic } from "@/registry/default/components/icons/wine";

export const Wine = /* @__PURE__ */ createAnimatedIcon(WineStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 5],
        [0.23, 0, 0, -5],
        [0.35, 0, 0, 7],
        [0.47, 0, 0, -7],
        [0.59, 0, 0.4, 1],
        [0.74, 0, -1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.23, 0, 0, 5],
        [0.35, 0, 0, -7],
        [0.47, 0, 0, 7],
        [0.59, 0, 0, 0, 0.96, 1],
        [0.74, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Wine as WineIcon };
