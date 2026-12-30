"use client";
// Generated from icons/motion/umbrella.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Umbrella as UmbrellaStatic } from "@/registry/default/components/icons/umbrella";

export const Umbrella = /* @__PURE__ */ createAnimatedIcon(UmbrellaStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.02, 1.05],
        [0.24, 0, 0, 0, 0.98, 0.89],
        [0.38, 0, 0, 0, 1.03, 1.07],
        [0.51, 0, 0, 0, 1, 0.96],
        [0.67, 0, 0, 0, 1.01, 0.84],
        [0.83, 0, 0, 0, 0.98, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 4],
      run: [
        [0],
        [0.11, 0, -0.45],
        [0.24, 0, 1],
        [0.38, 0, -0.63],
        [0.51, 0, 0.36],
        [0.67, 0, 1.44],
        [0.83, 0, -0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.24, 0, 0, 3],
        [0.38, 0, 0, -3],
        [0.51, 0, 0, -1],
        [0.67, 0, 0, 6],
        [0.83, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Umbrella as UmbrellaIcon };
