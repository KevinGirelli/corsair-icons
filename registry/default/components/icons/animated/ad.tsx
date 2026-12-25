"use client";
// Generated from icons/motion/ad.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ad as AdStatic } from "@/registry/default/components/icons/ad";

export const Ad = /* @__PURE__ */ createAnimatedIcon(AdStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [8, 15],
      run: [
        [0],
        [0.18, 0, -1.2],
        [0.34, 0, 0, 0, 1.08, 0.88],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [15.75, 15],
      run: [
        [0],
        [0.18],
        [0.38, 0, -1.2],
        [0.54, 0, 0, 0, 1.08, 0.88],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.4],
        [0.58, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Ad as AdIcon };
