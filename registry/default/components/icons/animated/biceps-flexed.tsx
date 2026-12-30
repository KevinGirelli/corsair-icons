"use client";
// Generated from icons/motion/biceps-flexed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BicepsFlexed as BicepsFlexedStatic } from "@/registry/default/components/icons/biceps-flexed";

export const BicepsFlexed = /* @__PURE__ */ createAnimatedIcon(BicepsFlexedStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [6, 21],
      run: [
        [0],
        [0.15, 0, 0, -3, 1.05],
        [0.3, 0, 0, 2, 0.98],
        [0.45, 0, 0, -5, 1.06],
        [0.72, 0, 0, -3, 1.02],
        [0.87, 0, 0, 6, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.45],
        [0.51, -0.5],
        [0.56, 0.5],
        [0.61, -0.7],
        [0.66, 0.7],
        [0.72, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BicepsFlexed as BicepsFlexedIcon };
