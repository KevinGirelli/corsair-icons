"use client";
// Generated from icons/motion/hamburger.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hamburger as HamburgerStatic } from "@/registry/default/components/icons/hamburger";

export const Hamburger = /* @__PURE__ */ createAnimatedIcon(HamburgerStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.04],
        [0.23, 0, 0, 0, 1, 0.95],
        [0.35, 0, 0, 0, 1, 1.05],
        [0.47, 0, 0, 0, 1, 0.93],
        [0.59, 0, 0, 0, 1, 0.86],
        [0.75, 0, -0.4, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.23, 0, 0, 0, 1, 0.96],
        [0.35, 0, 0, 0, 1, 1.03],
        [0.47, 0, 0, 0, 1, 0.94],
        [0.59, 0, 0, 0, 1, 0.88],
        [0.75, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [13, 12],
      run: [
        [0],
        [0.35, 0, 0, 0, 1, 1.01],
        [0.47, 0, 0, 0, 1, 0.95],
        [0.59, 0, 0, 0, 1, 0.89],
        [0.75, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, -0.4],
        [0.23, 0, 0, -1.5],
        [0.35, 0, -0.6, 1],
        [0.47, 0, 0, 2],
        [0.59, 0, 0, 0, 1.02, 0.97],
        [0.75, 0, -1.1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Hamburger as HamburgerIcon };
