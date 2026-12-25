"use client";
// Generated from icons/motion/baseline.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Baseline as BaselineStatic } from "@/registry/default/components/icons/baseline";

export const Baseline = /* @__PURE__ */ createAnimatedIcon(BaselineStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.18, 0, -0.6, -8],
        [0.4, 0, -0.6, 8],
        [0.6, 0, -0.4, -5],
        [0.78, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, -0.55, -0.5, 7, 1.5, 1],
        [0.4, 0.55, -0.5, -7, 1.5, 1],
        [0.6, -0.35, -0.4, 4, 1.4, 1],
        [0.78, 0.15, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 0, 1.1, -2],
        [0.4, 0, 1.1, 2],
        [0.6, 0, 0.6, -1],
        [0.78, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { Baseline as BaselineIcon };
