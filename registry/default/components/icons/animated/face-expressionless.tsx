"use client";
// Generated from icons/motion/face-expressionless.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceExpressionless as FaceExpressionlessStatic } from "@/registry/default/components/icons/face-expressionless";

export const FaceExpressionless = /* @__PURE__ */ createAnimatedIcon(FaceExpressionlessStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1.8],
        [0.24, 1.8],
        [0.38, -1.8],
        [0.52, -1.8],
        [0.6, 0, 1.4, -9],
        [0.72, 0, 1.4, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "linear", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.52],
        [0.6, 0, 1.4, -9],
        [0.72, 0, 1.4, -9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "linear", 0.5],
    },
  ],
});
export { FaceExpressionless as FaceExpressionlessIcon };
