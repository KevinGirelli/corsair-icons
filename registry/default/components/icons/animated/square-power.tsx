"use client";
// Generated from icons/motion/square-power.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePower as SquarePowerStatic } from "@/registry/default/components/icons/square-power";

export const SquarePower = /* @__PURE__ */ createAnimatedIcon(SquarePowerStatic, {
  duration: 550,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1650,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.72, 0.72, 0.35],
        [0.5, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquarePower as SquarePowerIcon };
