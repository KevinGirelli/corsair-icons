"use client";
// Generated from icons/motion/heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heart as HeartStatic } from "@/registry/default/components/icons/heart";

export const Heart = /* @__PURE__ */ createAnimatedIcon(HeartStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.93, 0.97],
        [0.26, 0, 0, -3, 1.09, 1.08],
        [0.42, 0, 0, 0, 0.95, 0.94],
        [0.56, 0, 0, 2, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Heart as HeartIcon };
