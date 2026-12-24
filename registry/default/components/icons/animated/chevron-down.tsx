"use client";
// Generated from icons/motion/chevron-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronDown as ChevronDownStatic } from "@/registry/default/components/icons/chevron-down";

export const ChevronDown = /* @__PURE__ */ createAnimatedIcon(ChevronDownStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, 2],
        [0.7, 0, -0.5],
        [1],
      ],
      pose: [1, 0, 0, 180],
    },
  ],
});
export { ChevronDown as ChevronDownIcon };
