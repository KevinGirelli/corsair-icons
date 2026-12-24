"use client";
// Generated from icons/motion/check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Check as CheckStatic } from "@/registry/default/components/icons/check";

export const Check = /* @__PURE__ */ createAnimatedIcon(CheckStatic, {
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    {
      run: [
        [0, 0, 0, -10, 0.7],
        [0.6, 0, 0, 0, 1.08],
        [1],
      ],
    },
  ],
});
export { Check as CheckIcon };
