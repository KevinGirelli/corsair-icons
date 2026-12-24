"use client";
// Generated from icons/motion/square-menu.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareMenu as SquareMenuStatic } from "@/registry/default/components/icons/square-menu";

export const SquareMenu = /* @__PURE__ */ createAnimatedIcon(SquareMenuStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 8],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.28, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [7, 12],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.15, 0.15, 0],
        [0.26, 0, 0, 0, 0.2],
        [0.42, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [7, 16],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.38, 0, 0, 0, 0.15, 0.15, 0],
        [0.4, 0, 0, 0, 0.2],
        [0.56, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.52],
        [0.66, 0, 0.4, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareMenu as SquareMenuIcon };
