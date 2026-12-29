"use client";
// Generated from icons/motion/plane-takeoff.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlaneTakeoff as PlaneTakeoffStatic } from "@/registry/default/components/icons/plane-takeoff";

export const PlaneTakeoff = /* @__PURE__ */ createAnimatedIcon(PlaneTakeoffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [10, 14],
      run: [
        [0],
        [0.12, 0.7, 0.8, 2],
        [0.24, -0.3, 0.4, 1],
        [0.38, 1.2, 1.3, 4],
        [0.58, 1.4, -2.4, -8],
        [0.72, 0.6, -1.4, -3],
        [0.87, 0, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.12, -0.7],
        [0.24],
        [0.4, -1.4],
        [0.6, -1.6, 0, 0, 0.94, 1],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { PlaneTakeoff as PlaneTakeoffIcon };
