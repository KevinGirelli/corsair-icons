"use client";
// Generated from icons/motion/rainbow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rainbow as RainbowStatic } from "@/registry/default/components/icons/rainbow";

export const Rainbow = /* @__PURE__ */ createAnimatedIcon(RainbowStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.12],
        [0.25, 0, 0, 0, 0.92],
        [0.48, 0, 0, 0, 1.15],
        [0.62, 0, 0, 0, 0.88],
        [0.8, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.11],
        [0.18, 0, 0, 0, 1.06],
        [0.32, 0, 0, 0, 0.97],
        [0.55, 0, 0, 0, 1.08],
        [0.69, 0, 0, 0, 0.94],
        [0.86, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.18],
        [0.25, 0, 0, 0, 1.05],
        [0.39, 0, 0, 0, 0.98],
        [0.62, 0, 0, 0, 1.08],
        [0.76, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Rainbow as RainbowIcon };
