"use client";
// Generated from icons/motion/arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRight as ArrowRightStatic } from "@/registry/default/components/icons/arrow-right";

export const ArrowRight = /* @__PURE__ */ createAnimatedIcon(ArrowRightStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      origin: [5, 12],
      run: [
        [0],
        [0.4, 0, 0, 0, 1.1429, 1],
        [1],
      ],
      pose: [1, 0, 0, 0, 1.1429, 1],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.4, 2],
        [1],
      ],
      pose: [1, 2],
    },
  ],
});
export { ArrowRight as ArrowRightIcon };
