"use client";
// Generated from icons/motion/recycle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Recycle as RecycleStatic } from "@/registry/default/components/icons/recycle";

export const Recycle = /* @__PURE__ */ createAnimatedIcon(RecycleStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      run: [
        [0],
        [0.136, -0.625, 1.083],
        [0.3128, 0.5, -0.866],
        [0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4, 5],
      run: [
        [0],
        [0.16],
        [0.296, -0.625, -1.082],
        [0.4728, 0.5, 0.866],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.32],
        [0.456, 1.25],
        [0.6328, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Recycle as RecycleIcon };
