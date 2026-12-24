"use client";
// Generated from icons/motion/scaling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scaling as ScalingStatic } from "@/registry/default/components/icons/scaling";

export const Scaling = /* @__PURE__ */ createAnimatedIcon(ScalingStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [15, 9],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.72],
        [0.52, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.26, -1.68, 1.68],
        [0.52, 0.84, -0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, 1.68, -1.68],
        [0.52, -0.84, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [3, 21],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.92],
        [0.52, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Scaling as ScalingIcon };
