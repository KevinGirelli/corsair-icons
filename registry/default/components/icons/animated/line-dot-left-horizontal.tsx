"use client";
// Generated from icons/motion/line-dot-left-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineDotLeftHorizontal as LineDotLeftHorizontalStatic } from "@/registry/default/components/icons/line-dot-left-horizontal";

export const LineDotLeftHorizontal = /* @__PURE__ */ createAnimatedIcon(LineDotLeftHorizontalStatic, {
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
        [0.13, 0, 0, -9],
        [0.26, 0, 0, 7],
        [0.39, 0, 0, -13],
        [0.52, 0, 0, 10],
        [0.71, 0, 0, -20],
        [0.88, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, -1],
        [0.26, 0.4],
        [0.39, -1.4],
        [0.52, 0.4],
        [0.71, 2, -0.6],
        [0.88, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { LineDotLeftHorizontal as LineDotLeftHorizontalIcon };
