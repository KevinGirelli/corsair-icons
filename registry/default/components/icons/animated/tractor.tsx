"use client";
// Generated from icons/motion/tractor.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tractor as TractorStatic } from "@/registry/default/components/icons/tractor";

export const Tractor = /* @__PURE__ */ createAnimatedIcon(TractorStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [7, 20],
      run: [
        [0],
        [0.09, 0.8, 0, -2],
        [0.19, -1, 0, 1],
        [0.31, 1, 0, -4],
        [0.45, -1.6, 0, 2],
        [0.62, 2.2, 0, -6],
        [0.8, -0.5, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [17, 11.5],
      run: [
        [0],
        [0.09, 0, 0, -4, 1, 1.08],
        [0.19, 0, 0, 0, 1, 0.95],
        [0.31, 0, 0, -6, 1, 1.1],
        [0.47, 0, 0, 0, 1, 0.9],
        [0.6, 0, 0, 8, 1.05, 1.1],
        [0.78, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [5, 8],
      origin: [7, 15],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.96],
        [0.19],
        [0.31, 0, 0, 0, 0.95],
        [0.45],
        [0.62, 0.4, -0.3, 0, 0.92],
        [0.8, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Tractor as TractorIcon };
