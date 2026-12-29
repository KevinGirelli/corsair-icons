"use client";
// Generated from icons/motion/van.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Van as VanStatic } from "@/registry/default/components/icons/van";

export const Van = /* @__PURE__ */ createAnimatedIcon(VanStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 18],
      run: [
        [0],
        [0.13, 0, 0, -3.5],
        [0.26, 0, 0, 3.5],
        [0.4, 0, 0, -1, 1, 1.04],
        [0.54, 0, 0, 1, 0.98, 1.08],
        [0.66, 0, 0, 0, 1.03, 0.91],
        [0.8, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [3],
      origin: [16, 20],
      run: [
        [0],
        [0.4, 0, 0, 0, 0.97, 1.04],
        [0.54, 0, 0, 0, 0.96, 1.05],
        [0.66, 0, 0, 0, 1, 0.9],
        [0.8, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [4],
      origin: [7, 20],
      run: [
        [0],
        [0.4, 0, 0, 0, 0.97, 1.04],
        [0.54, 0, 0, 0, 0.96, 1.05],
        [0.68, 0, 0, 0, 1, 0.9],
        [0.82, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.13, -0.5],
        [0.26, 0.5],
        [0.54, 0, -0.5],
        [0.66, 0, 0.6],
        [0.8, 1, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { Van as VanIcon };
