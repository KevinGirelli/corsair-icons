"use client";
// Generated from icons/motion/arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRight as ArrowRightStatic } from "@/registry/default/components/icons/arrow-right";

export const ArrowRight = /* @__PURE__ */ createAnimatedIcon(ArrowRightStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 12],
      run: [
        [0],
        [0.2, 0.5, 0, 0, 0.764, 1],
        [0.36, 1.2, 0, 0, 1.129, 1],
        [0.47, 3.8, 0, 0, 0.986, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [19, 12],
      run: [
        [0],
        [0.2, -2.8, 0, 0, 1, 1.12],
        [0.36, 3, 0, 0, 1, 0.82],
        [0.47, 3.6, 0, 0, 1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ArrowRight as ArrowRightIcon };
