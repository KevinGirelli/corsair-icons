"use client";
// Generated from icons/motion/face-slightly-smiling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FaceSlightlySmiling as FaceSlightlySmilingStatic } from "@/registry/default/components/icons/face-slightly-smiling";

export const FaceSlightlySmiling = /* @__PURE__ */ createAnimatedIcon(FaceSlightlySmilingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 8],
        [0.25, 0, 0, 8, 1, 1, 0],
        [0.61, 0, 0, 6, 1, 1, 0],
        [0.62, 0, 0, 6],
        [0.84, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 9, 1, 1, 0],
        [0.25, 0, 0, 9],
        [0.5, 0, 0, 10],
        [0.62, 0, 0, 6, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["steps(1, end)", "steps(1, end)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 8.5],
        [0.5, 0, 0, 10, 1.06],
        [0.62, 0, 0, 6],
        [0.84, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 8.5, 1.12, 1.08],
        [0.5, 0, 0, 10, 1.16, 1.12],
        [0.62, 0, 0, 6, 1.08, 1.06],
        [0.84, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  still: ["filled"],
  add: [
    [
      "path",
      { d: "M13.3 10q1.7-1.4 3.4 0", opacity: "0" },
    ],
  ],
});
export { FaceSlightlySmiling as FaceSlightlySmilingIcon };
