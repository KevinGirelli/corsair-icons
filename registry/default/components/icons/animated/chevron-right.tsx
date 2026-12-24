"use client";
// Generated from icons/motion/chevron-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronRight as ChevronRightStatic } from "@/registry/default/components/icons/chevron-right";

export const ChevronRight = /* @__PURE__ */ createAnimatedIcon(ChevronRightStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 2],
        [0.7, -0.5],
        [1],
      ],
      pose: [1, 2],
    },
  ],
});
export { ChevronRight as ChevronRightIcon };
