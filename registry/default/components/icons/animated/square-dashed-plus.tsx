"use client";
// Generated from icons/motion/square-dashed-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedPlus as SquareDashedPlusStatic } from "@/registry/default/components/icons/square-dashed-plus";

export const SquareDashedPlus = /* @__PURE__ */ createAnimatedIcon(SquareDashedPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [12, 13],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, -2],
        [0.42, 0, -2.2],
        [0.56, 0, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4, 5, 6, 7, 8, 9, 10, 11],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.08],
        [0.5, 0, 0, 0, 1.08],
        [0.64, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24, -1.3, -1.3],
        [0.5, -1.3, -1.3],
        [0.64, 0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24, 1.3, -1.3],
        [0.5, 1.3, -1.3],
        [0.64, -0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24, 1.3, 1.3],
        [0.5, 1.3, 1.3],
        [0.64, -0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24, -1.3, 1.3],
        [0.5, -1.3, 1.3],
        [0.64, 0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SquareDashedPlus as SquareDashedPlusIcon };
