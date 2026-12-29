"use client";
// Generated from icons/motion/tent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tent as TentStatic } from "@/registry/default/components/icons/tent";

export const Tent = /* @__PURE__ */ createAnimatedIcon(TentStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3.5, 21],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.26, 0, 0, 6],
        [0.38, 0, 0, 2],
        [0.6, 0, 0, -6],
        [0.8, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [20.5, 21],
      run: [
        [0],
        [0.14, 0, 0, -6],
        [0.28, 0, 0, 5],
        [0.4, 0, 0, -2],
        [0.62, 0, 0, 6],
        [0.82, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.93],
        [0.27, 0, 0, 0, 1, 1.05],
        [0.41, 0, 0, 0, 1.04, 0.88],
        [0.62, 0, 0, 0, 0.96, 1.13],
        [0.81, 0, 0, 0, 1.01, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Tent as TentIcon };
