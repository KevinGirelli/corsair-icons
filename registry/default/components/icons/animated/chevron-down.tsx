"use client";
// Generated from icons/motion/chevron-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronDown as ChevronDownStatic } from "@/registry/default/components/icons/chevron-down";

export const ChevronDown = /* @__PURE__ */ createAnimatedIcon(ChevronDownStatic, {
  duration: 380,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1140,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.22, 0, -0.8, 0, 1.06, 0.86],
        [0.5, 0, 2.6, 0, 0.92, 1.14],
        [1],
      ],
      pose: [1, 0, 0, 180],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ChevronDown as ChevronDownIcon };
