"use client";
// Generated from icons/motion/chevron-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronLeft as ChevronLeftStatic } from "@/registry/default/components/icons/chevron-left";

export const ChevronLeft = /* @__PURE__ */ createAnimatedIcon(ChevronLeftStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, -2],
        [0.7, 0.5],
        [1],
      ],
      pose: [1, -2],
    },
  ],
});
export { ChevronLeft as ChevronLeftIcon };
