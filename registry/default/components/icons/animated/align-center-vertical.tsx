"use client";
// Generated from icons/motion/align-center-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignCenterVertical as AlignCenterVerticalStatic } from "@/registry/default/components/icons/align-center-vertical";

export const AlignCenterVertical = /* @__PURE__ */ createAnimatedIcon(AlignCenterVerticalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      run: [
        [0],
        [0.24, 0, 3],
        [0.42, 0, 3],
        [0.6, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.1],
        [0.3, 0, 2.8],
        [0.41, 0, 2.6],
        [0.6, 0, -2.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.34],
        [0.44, 0, 0, 0, 1, 0.94],
        [0.6, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { AlignCenterVertical as AlignCenterVerticalIcon };
