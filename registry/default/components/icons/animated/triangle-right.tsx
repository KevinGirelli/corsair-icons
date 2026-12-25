"use client";
// Generated from icons/motion/triangle-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TriangleRight as TriangleRightStatic } from "@/registry/default/components/icons/triangle-right";

export const TriangleRight = /* @__PURE__ */ createAnimatedIcon(TriangleRightStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 1.4, 0, 2],
        [0.38, -0.8, 0, -2],
        [0.52, 1.2, 1.4, 0, 1.03, 0.84],
        [0.66, -2.6, -1.8, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { TriangleRight as TriangleRightIcon };
