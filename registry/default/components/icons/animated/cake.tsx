"use client";
// Generated from icons/motion/cake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cake as CakeStatic } from "@/registry/default/components/icons/cake";

export const Cake = /* @__PURE__ */ createAnimatedIcon(CakeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [6, 7, 8],
      origin: [12, 4],
      run: [
        [0],
        [0.11, 0.8, 0, 0, 1, 1, 0.5],
        [0.22, -0.2],
        [0.34, 1.1, 0, 0, 1, 1, 0.4],
        [0.45, -0.2],
        [0.58, 1.3, 0.2, 0, 1, 1, 0.35],
        [0.74, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3, 4, 5],
      origin: [12, 11],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 1.05],
        [0.34, 0, 0, 0, 1, 0.94],
        [0.45, 0, 0, 0, 1, 1.06],
        [0.58, 0, 0, 0, 1, 0.9],
        [0.74, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 1.5],
        [0.22, 0, 0, -0.5],
        [0.34, 0, 0, 2.5],
        [0.45, 0, 0, -1],
        [0.58, 0, 0, 2, 1.03, 0.95],
        [0.74, 0, -1, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Cake as CakeIcon };
