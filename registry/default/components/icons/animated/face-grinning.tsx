"use client";
// Generated from icons/motion/face-grinning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceGrinning as FaceGrinningStatic } from "@/registry/default/components/icons/face-grinning";

export const FaceGrinning = /* @__PURE__ */ createAnimatedIcon(FaceGrinningStatic, {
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
        [0.14, 0, -1.1, 0, 1.03],
        [0.28, 0, -1.1, 0, 1.03],
        [0.37, 0, -0.9, 0, 1.03],
        [0.46, 0, -0.9, 0, 1.03],
        [0.57, 0, 0.6, 5],
        [0.68, 0, 0.6, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 9.5],
      run: [
        [0],
        [0.14, 0, -1.175, 0, 1.03],
        [0.28, 0, -1.175, 0, 1.03],
        [0.37, 0, -0.975, 0, 1.03],
        [0.46, 0, -0.975, 0, 1.03],
        [0.57, 0.218, 0.61, 5, 1.2, 0.5],
        [0.68, 0.218, 0.61, 5, 1.2, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, -0.98, 0, 1.133],
        [0.28, 0, -0.98, 0, 1.071],
        [0.37, 0.7, -0.78, 0, 1.03],
        [0.46, -0.7, -0.78, 0, 1.03],
        [0.57, -0.349, 0.585, 5, 1.12],
        [0.68, -0.349, 0.585, 5, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { FaceGrinning as FaceGrinningIcon };
