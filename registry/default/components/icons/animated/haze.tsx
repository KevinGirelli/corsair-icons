"use client";
// Generated from icons/motion/haze.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Haze as HazeStatic } from "@/registry/default/components/icons/haze";

export const Haze = /* @__PURE__ */ createAnimatedIcon(HazeStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.94, 1],
        [0.24, 0.5],
        [0.37, 0, 0, 0, 0.9, 1],
        [0.5, -0.6],
        [0.64, 0, 0, 0, 0.88, 1],
        [0.8, 0, 0, 0, 1.02, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [5],
      origin: [12, 21],
      run: [
        [0],
        [0.12, -0.6],
        [0.24, 0, 0, 0, 0.92, 1],
        [0.37, 0.7],
        [0.5, 0, 0, 0, 0.9, 1],
        [0.64, -0.9],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [6],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.03, 0.95],
        [0.24, 0, 0, 0, 0.98, 1.04],
        [0.37, 0, 0, 0, 1.03, 0.93],
        [0.5, 0, 0, 0, 0.97, 1.06],
        [0.64, 0, 0, 0, 1.02, 0.9],
        [0.8, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1, 2, 3, 7],
      origin: [12, 13],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.04, 1.04, 0.6],
        [0.37, 0, 0, 0, 0.98],
        [0.5, 0, 0, 0, 1.05, 1.05, 0.5],
        [0.64, 0, 0, 0, 0.96],
        [0.8, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Haze as HazeIcon };
