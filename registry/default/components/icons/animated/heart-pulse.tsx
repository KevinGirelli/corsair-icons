"use client";
// Generated from icons/motion/heart-pulse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartPulse as HeartPulseStatic } from "@/registry/default/components/icons/heart-pulse";

export const HeartPulse = /* @__PURE__ */ createAnimatedIcon(HeartPulseStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 1.2],
        [0.2, 0, 0, 0, 1, 0.88],
        [0.34, 0, 0, 0, 1, 1.2],
        [0.46, 0, 0, 0, 1, 0.85],
        [0.64, 0, 0, 0, 1.01, 1.2],
        [0.82, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.03],
        [0.22, 0, 0, 0, 0.99],
        [0.37, 0, 0, 0, 1.05],
        [0.49, 0, 0, 0, 0.98],
        [0.67, 0, -0.3, 0, 1.08],
        [0.84, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { HeartPulse as HeartPulseIcon };
