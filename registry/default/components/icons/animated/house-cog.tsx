"use client";
// Generated from icons/motion/house-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HouseCog as HouseCogStatic } from "@/registry/default/components/icons/house-cog";

export const HouseCog = /* @__PURE__ */ createAnimatedIcon(HouseCogStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4, 5, 6, 7, 8, 9, 10],
      origin: [18, 18],
      run: [
        [0, 0, 0, -90],
        [0.12, 0, 0, -97],
        [0.32, 0, 0, -39],
        [0.44, 0, 0, -45],
        [0.66, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [3, 21],
      run: [
        [0],
        [0.24],
        [0.34, 0, 0, 0, 0.98, 1.08],
        [0.5],
        [0.66, 0, 0, 0, 0.98, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HouseCog as HouseCogIcon };
