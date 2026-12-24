"use client";
// Generated from icons/motion/iteration-cw.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IterationCw as IterationCwStatic } from "@/registry/default/components/icons/iteration-cw";

export const IterationCw = /* @__PURE__ */ createAnimatedIcon(IterationCwStatic, {
  duration: 850,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 10],
      run: [
        [0, 0, 0, -360],
        [0.14, 0, 0, -374],
        [0.36, 0, 1.6, -190, 0.9],
        [0.58, -3.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.4, 0, 0.7, 0.6)", "cubic-bezier(0.35, 0.5, 0.65, 1)", 0.5],
    },
  ],
});
export { IterationCw as IterationCwIcon };
