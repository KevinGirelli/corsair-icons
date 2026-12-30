"use client";
// Generated from icons/motion/sparkle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sparkle as SparkleStatic } from "@/registry/default/components/icons/sparkle";

export const Sparkle = /* @__PURE__ */ createAnimatedIcon(SparkleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 16, 0.85],
        [0.28, 0, 0, -6, 1.05],
        [0.43, 0, 0, 24, 0.75],
        [0.58, 0, 0, -8, 1.04],
        [0.76, 0, 0, 45, 1.02],
        [0.9, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Sparkle as SparkleIcon };
