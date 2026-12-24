"use client";
// Generated from icons/motion/circle-ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleEllipsis as CircleEllipsisStatic } from "@/registry/default/components/icons/circle-ellipsis";

export const CircleEllipsis = /* @__PURE__ */ createAnimatedIcon(CircleEllipsisStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 12],
      run: [
        [0],
        [0.26, -1.95],
        [0.46, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [7, 12],
      run: [
        [0],
        [0.26, 1.95],
        [0.46, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.7],
        [0.46, 0, 0, 0, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.5, 0, 0, 0, 1.085],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CircleEllipsis as CircleEllipsisIcon };
