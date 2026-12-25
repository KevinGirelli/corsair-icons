"use client";
// Generated from icons/motion/chevrons-left-right-ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsLeftRightEllipsis as ChevronsLeftRightEllipsisStatic } from "@/registry/default/components/icons/chevrons-left-right-ellipsis";

export const ChevronsLeftRightEllipsis = /* @__PURE__ */ createAnimatedIcon(ChevronsLeftRightEllipsisStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [8, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.75],
        [0.2, 0.6, -2.8, 0, 1.3],
        [0.34, 0, 0.6, 0, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 12],
      run: [
        [0],
        [0.18],
        [0.26, 0, 0, 0, 0.75],
        [0.38, -0.6, -2.8, 0, 1.3],
        [0.52, 0, 0.6, 0, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.44, 0, 0, 0, 0.75],
        [0.57, 0, -3.6, 0, 1.4],
        [0.72, 0, 0.6, 0, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [2, 12],
      run: [
        [0],
        [0.08, 0.3],
        [0.22, -1.2],
        [0.31, -0.5],
        [0.4, -1.7],
        [0.49, -1],
        [0.6, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [22, 12],
      run: [
        [0],
        [0.08, -0.3],
        [0.22, 1.2],
        [0.31, 0.5],
        [0.4, 1.7],
        [0.49, 1],
        [0.6, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChevronsLeftRightEllipsis as ChevronsLeftRightEllipsisIcon };
