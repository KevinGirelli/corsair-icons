"use client";
// Generated from icons/motion/align-end-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignEndHorizontal as AlignEndHorizontalStatic } from "@/registry/default/components/icons/align-end-horizontal";

export const AlignEndHorizontal = /* @__PURE__ */ createAnimatedIcon(AlignEndHorizontalStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 18],
      run: [
        [0],
        [0.2, 0, -2.4],
        [0.4, 0, 0.5, 0, 1.04, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [17, 18],
      run: [
        [0],
        [0.06],
        [0.3, 0, -4],
        [0.48, 0, 0.5, 0, 1.06, 0.93],
        [0.64, 0, -1.5],
        [0.78, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.38],
        [0.5, 0, 1.3],
        [0.68, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { AlignEndHorizontal as AlignEndHorizontalIcon };
