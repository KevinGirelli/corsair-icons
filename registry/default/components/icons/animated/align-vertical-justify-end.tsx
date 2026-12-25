"use client";
// Generated from icons/motion/align-vertical-justify-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalJustifyEnd as AlignVerticalJustifyEndStatic } from "@/registry/default/components/icons/align-vertical-justify-end";

export const AlignVerticalJustifyEnd = /* @__PURE__ */ createAnimatedIcon(AlignVerticalJustifyEndStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0, -3],
        [0.24, 0, -3],
        [0.31, 0, -2],
        [0.42, 0, -2],
        [0.49, 0, -1],
        [0.6, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.1, 2.4],
        [0.22, 2.4],
        [0.32, -1.2],
        [0.42],
        [0.56],
        [0.64, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.58],
        [0.67, 0, 1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { AlignVerticalJustifyEnd as AlignVerticalJustifyEndIcon };
