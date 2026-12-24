"use client";
// Generated from icons/motion/arrow-big-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowBigDown as ArrowBigDownStatic } from "@/registry/default/components/icons/arrow-big-down";

export const ArrowBigDown = /* @__PURE__ */ createAnimatedIcon(ArrowBigDownStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20.6],
      run: [
        [0],
        [0.2, 0, -2.2, 0, 1.04, 0.92],
        [0.4, 0, 2.4, 0, 0.96, 1.08],
        [0.52, 0, 3, 0, 1.06, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ArrowBigDown as ArrowBigDownIcon };
