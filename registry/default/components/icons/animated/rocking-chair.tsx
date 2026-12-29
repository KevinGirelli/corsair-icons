"use client";
// Generated from icons/motion/rocking-chair.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RockingChair as RockingChairStatic } from "@/registry/default/components/icons/rocking-chair";

export const RockingChair = /* @__PURE__ */ createAnimatedIcon(RockingChairStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 7],
      run: [
        [0],
        [0.11, -1.1, 0, -5],
        [0.23, 1.1, 0, 5],
        [0.34, -0.4, 0, -2],
        [0.48, -0.2, 0, -1],
        [0.63, 1.8, 0, 7.5],
        [0.81, -1, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.34, 0, 0, 0, 1, 0.96],
        [0.48, 0, 0, 0, 1, 0.92],
        [0.64, 0, 0, 0, 1, 1.08],
        [0.82, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { RockingChair as RockingChairIcon };
