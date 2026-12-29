"use client";
// Generated from icons/motion/fishing-rod.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FishingRod as FishingRodStatic } from "@/registry/default/components/icons/fishing-rod";

export const FishingRod = /* @__PURE__ */ createAnimatedIcon(FishingRodStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20, 18],
      run: [
        [0],
        [0.09, 0, 0, 6],
        [0.17, 0, 0, -5],
        [0.27],
        [0.37, 0, 0, 9],
        [0.46, 0, 0, -7],
        [0.68, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [4, 15],
      run: [
        [0],
        [0.09, 0, 0, 0.6],
        [0.27],
        [0.37, 0, 0, 1],
        [0.53, 0, 0.2],
        [0.68, 0, 0.3, 2.5],
        [0.84, 0, -1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [4, 11],
      run: [
        [0],
        [0.25],
        [0.37, 0, 0, 0, 1.1, 1],
        [0.53],
        [0.68, 0, 0, 0, 0.85, 1],
        [0.84, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { FishingRod as FishingRodIcon };
