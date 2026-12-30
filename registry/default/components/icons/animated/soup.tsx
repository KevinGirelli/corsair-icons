"use client";
// Generated from icons/motion/soup.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Soup as SoupStatic } from "@/registry/default/components/icons/soup";

export const Soup = /* @__PURE__ */ createAnimatedIcon(SoupStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [5, 4, 3],
      origin: [11.5, 7],
      run: [
        [0],
        [0.12, 0, 0, -5, 1, 0.94],
        [0.24, 0, 0, 3],
        [0.36, 0, 0, -7, 1, 0.9],
        [0.48, 0, 0, 3],
        [0.6, 0, 0, 0, 1, 0.82],
        [0.75, 0, 0, 2, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [19.5, 12],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 5],
        [0.48, 0, 0, 2],
        [0.6, 0, 0, 8],
        [0.75, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, -1.5],
        [0.24, 0, 0, 1],
        [0.36, 0, 0, -2.5],
        [0.48, 0, 0, 1.5],
        [0.6, 0, 0.5],
        [0.75, 0, -1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Soup as SoupIcon };
