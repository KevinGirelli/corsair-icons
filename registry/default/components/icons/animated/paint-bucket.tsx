"use client";
// Generated from icons/motion/paint-bucket.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PaintBucket as PaintBucketStatic } from "@/registry/default/components/icons/paint-bucket";

export const PaintBucket = /* @__PURE__ */ createAnimatedIcon(PaintBucketStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [9, 18],
      run: [
        [0],
        [0.2, 0, 0, -8],
        [0.44, 0, 0, 6],
        [0.56, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 18],
      run: [
        [0],
        [0.2, 0, 0, -6],
        [0.44, 0, 0, 3],
        [0.56, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [20, 17],
      run: [
        [0],
        [0.16, 0, 1.6, 0, 1, 1, 0],
        [0.4, 0, -0.3, 0, 0.4, 0.4, 0],
        [0.56, 0, -0.3, 0, 0.7],
        [0.72, 0, 0.9, 0, 1.06, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { PaintBucket as PaintBucketIcon };
