"use client";
// Generated from icons/motion/arrow-big-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowBigRight as ArrowBigRightStatic } from "@/registry/default/components/icons/arrow-big-right";

export const ArrowBigRight = /* @__PURE__ */ createAnimatedIcon(ArrowBigRightStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [20.5, 12],
      run: [
        [0],
        [0.2, -2.2, 0, 0, 0.92, 1.04],
        [0.4, 2.4, 0, 0, 1.08, 0.96],
        [0.52, 3, 0, 0, 0.86, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ArrowBigRight as ArrowBigRightIcon };
