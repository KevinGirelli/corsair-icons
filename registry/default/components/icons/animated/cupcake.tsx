"use client";
// Generated from icons/motion/cupcake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cupcake as CupcakeStatic } from "@/registry/default/components/icons/cupcake";

export const Cupcake = /* @__PURE__ */ createAnimatedIcon(CupcakeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.95],
        [0.23, 0, 0, 0, 1, 1.02],
        [0.35, 0, 0, 0, 1, 0.92],
        [0.46, 0, 0, 0, 1, 1.03],
        [0.59, 0, 0, 0, 1, 0.88],
        [0.75, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [12, 4],
      run: [
        [0],
        [0.12, 0, 0.45],
        [0.23, 0, -0.4],
        [0.35, 0, 0.72],
        [0.46, 0, -0.6],
        [0.59, 0, 1.08],
        [0.75, 0, -2.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2, 3, 5],
      origin: [12, 13],
      run: [
        [0],
        [0.35, 0, 0, 0, 1, 0.98],
        [0.46],
        [0.59, 0, 0, 0, 1, 0.92],
        [0.75, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 2.5],
        [0.23, 0, 0, -1],
        [0.35, 0, 0, -3],
        [0.46, 0, 0, 1],
        [0.59],
        [0.75, 0, -0.3, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Cupcake as CupcakeIcon };
