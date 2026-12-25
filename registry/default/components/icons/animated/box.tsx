"use client";
// Generated from icons/motion/box.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Box as BoxStatic } from "@/registry/default/components/icons/box";

export const Box = /* @__PURE__ */ createAnimatedIcon(BoxStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.1],
        [0.5, 0, 0, 0, 1, 0.7],
        [0.68, 0, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.95],
        [0.5, 0, -0.15, 0, 1, 1.135],
        [0.68, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      run: [
        [0],
        [0.24, 0, 0.6],
        [0.5, 0, -1.2],
        [0.68, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Box as BoxIcon };
