"use client";
// Generated from icons/motion/face-slightly-smiling-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceSlightlySmilingPlus as FaceSlightlySmilingPlusStatic } from "@/registry/default/components/icons/face-slightly-smiling-plus";

export const FaceSlightlySmilingPlus = /* @__PURE__ */ createAnimatedIcon(FaceSlightlySmilingPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 4],
      origin: [19, 5],
      run: [
        [0],
        [0.1, 1, -0.9],
        [0.22, -1.1, 1.1],
        [0.34, 1, -0.9],
        [0.46, -1.2, 1.2],
        [0.62, 1, -0.9, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1],
        [0.22, -0.9, 0.9],
        [0.34],
        [0.46, -1.1, 1.1],
        [0.62, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 5],
      origin: [12, 9.5],
      run: [
        [0],
        [0.1],
        [0.22, -0.9, 0.9, 0, 1, 0.7],
        [0.34],
        [0.46, -1.1, 1.1, 0, 1, 0.5],
        [0.62, 0, -0.4, 0, 1.2, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 15.7],
      run: [
        [0],
        [0.1],
        [0.22, -0.9, 0.9, 0, 0.92],
        [0.34, 0, 0, 0, 0.95],
        [0.46, -1.1, 1.1, 0, 0.88],
        [0.62, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { FaceSlightlySmilingPlus as FaceSlightlySmilingPlusIcon };
