"use client";
// Generated from icons/motion/triangle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Triangle as TriangleStatic } from "@/registry/default/components/icons/triangle";

export const Triangle = /* @__PURE__ */ createAnimatedIcon(TriangleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -3, 1.02, 0.88],
        [0.28, 0, 0, 0, 0.97, 1.05],
        [0.42, 0, 0, 3, 1.01, 0.84],
        [0.56, 0, 0, 0, 0.96, 1.06],
        [0.75, 0, 0, -7],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Triangle as TriangleIcon };
