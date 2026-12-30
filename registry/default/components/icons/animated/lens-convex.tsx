"use client";
// Generated from icons/motion/lens-convex.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LensConvex as LensConvexStatic } from "@/registry/default/components/icons/lens-convex";

export const LensConvex = /* @__PURE__ */ createAnimatedIcon(LensConvexStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -7, 1.05, 1],
        [0.28, 0, 0, 5],
        [0.42, 0, 0, -12],
        [0.56, 0, 0, 10, 0.95, 1],
        [0.72, 0, 0, -14],
        [0.87, 0, 0, 3, 1.14, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.7],
        [0.28, 0.6],
        [0.42, -1.1],
        [0.56, 1.1],
        [0.72, 0, -1],
        [0.87, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { LensConvex as LensConvexIcon };
