"use client";
// Generated from icons/motion/shredder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shredder as ShredderStatic } from "@/registry/default/components/icons/shredder";

export const Shredder = /* @__PURE__ */ createAnimatedIcon(ShredderStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 13],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.93],
        [0.2, 0, 0, 0, 1, 0.96],
        [0.32, 0, 0, 0, 1, 0.87],
        [0.42, 0, 0, 0, 1, 0.91],
        [0.53, 0, 0, 0, 1, 0.84],
        [0.68, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 4],
      origin: [14, 17],
      run: [
        [0],
        [0.11, 0, 0.5],
        [0.2, 0, 0.2],
        [0.32, 0, 0.9],
        [0.42, 0, 0.4],
        [0.53, 0, 0.2],
        [0.66, 0, 1.5, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3, 6],
      origin: [10, 17],
      run: [
        [0],
        [0.11, 0, 0.2],
        [0.2, 0, 0.5],
        [0.32, 0, 0.4],
        [0.42, 0, 1],
        [0.53, 0, 0.2],
        [0.7, 0, 1.6, 0, 1, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 13],
      run: [
        [0],
        [0.11, 0, 0, -0.8],
        [0.2, 0, 0, 1.2],
        [0.32, 0, 0, -1],
        [0.42, 0, 0, 1.5],
        [0.53, 0, 0.3],
        [0.67, 0, -1, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Shredder as ShredderIcon };
