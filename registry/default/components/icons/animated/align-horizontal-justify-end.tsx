"use client";
// Generated from icons/motion/align-horizontal-justify-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalJustifyEnd as AlignHorizontalJustifyEndStatic } from "@/registry/default/components/icons/align-horizontal-justify-end";

export const AlignHorizontalJustifyEnd = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalJustifyEndStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, -2.8],
        [0.3, 0.4],
        [0.4],
        [0.56],
        [0.74, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.36, 1.02],
        [0.46],
        [0.54],
        [0.62, -1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.27],
        [0.4, 2.8],
        [0.55, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { AlignHorizontalJustifyEnd as AlignHorizontalJustifyEndIcon };
