"use client";
// Generated from icons/motion/toggle-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ToggleRight as ToggleRightStatic } from "@/registry/default/components/icons/toggle-right";

export const ToggleRight = /* @__PURE__ */ createAnimatedIcon(ToggleRightStatic, {
  duration: 450,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1350,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 12],
      run: [
        [0],
        [0.16, 0.7, 0, 0, 0.94, 1.05],
        [0.5, -6.5, 0, 0, 1.08, 0.96],
        [0.6, -6],
        [1],
      ],
      pose: [1, -6],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { ToggleRight as ToggleRightIcon };
