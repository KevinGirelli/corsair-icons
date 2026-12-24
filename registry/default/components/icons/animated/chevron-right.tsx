"use client";
// Generated from icons/motion/chevron-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronRight as ChevronRightStatic } from "@/registry/default/components/icons/chevron-right";

export const ChevronRight = /* @__PURE__ */ createAnimatedIcon(ChevronRightStatic, {
  duration: 420,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1260,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.26, -1.4, 0, 0, 0.86, 1.05],
        [0.52, 2.4, 0, 0, 1.12, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ChevronRight as ChevronRightIcon };
