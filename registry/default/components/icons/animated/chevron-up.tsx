"use client";
// Generated from icons/motion/chevron-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronUp as ChevronUpStatic } from "@/registry/default/components/icons/chevron-up";

export const ChevronUp = /* @__PURE__ */ createAnimatedIcon(ChevronUpStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, -2],
        [0.7, 0, 0.5],
        [1],
      ],
      pose: [1, 0, 0, 180],
    },
  ],
});
export { ChevronUp as ChevronUpIcon };
