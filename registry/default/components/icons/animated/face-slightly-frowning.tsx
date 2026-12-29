"use client";
// Generated from icons/motion/face-slightly-frowning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceSlightlyFrowning as FaceSlightlyFrowningStatic } from "@/registry/default/components/icons/face-slightly-frowning";

export const FaceSlightlyFrowning = /* @__PURE__ */ createAnimatedIcon(FaceSlightlyFrowningStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 1],
        [0.27, 0, 1],
        [0.37, 0, 1],
        [0.47, 0, 1],
        [0.64, 0, -1, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 9.5],
      run: [
        [0],
        [0.15, 0, 2.4],
        [0.27, 0, 2.4],
        [0.37, 0, 2.4],
        [0.47, 0, 2.4],
        [0.64, 0, -1.1, 0, 1.248, 0.52],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.15, 0, 1.9],
        [0.27, 0.8, 1.4],
        [0.37, -0.8, 1.9],
        [0.47, 0.8, 1.4],
        [0.64, 0, -1.38, 0, 0.936],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { FaceSlightlyFrowning as FaceSlightlyFrowningIcon };
