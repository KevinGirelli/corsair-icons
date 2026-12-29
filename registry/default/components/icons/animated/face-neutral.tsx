"use client";
// Generated from icons/motion/face-neutral.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceNeutral as FaceNeutralStatic } from "@/registry/default/components/icons/face-neutral";

export const FaceNeutral = /* @__PURE__ */ createAnimatedIcon(FaceNeutralStatic, {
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
        [0.14, 0, 1.1],
        [0.26, 0, 1.1],
        [0.4, 1.1],
        [0.54, 1.1],
        [0.68, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 9.5],
      run: [
        [0],
        [0.14, 0, 2.3],
        [0.26, 0, 2.3],
        [0.4, 2.5],
        [0.54, 2.5],
        [0.68, 2.5, 0, 0, 1, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, 1.6],
        [0.26, 0, 1.6],
        [0.4, 1.5],
        [0.54, 1.9, 0, -9],
        [0.68, 1.9, 0, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { FaceNeutral as FaceNeutralIcon };
