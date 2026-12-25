"use client";
// Generated from icons/motion/align-vertical-justify-center.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalJustifyCenter as AlignVerticalJustifyCenterStatic } from "@/registry/default/components/icons/align-vertical-justify-center";

export const AlignVerticalJustifyCenter = /* @__PURE__ */ createAnimatedIcon(AlignVerticalJustifyCenterStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0, -2.8],
        [0.35, 0, 1.5],
        [0.52, 0, -2.2],
        [0.68, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24],
        [0.36, 0, 1.9],
        [0.5, 0, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.36, 0, 2.2],
        [0.44, 0, 2.5],
        [0.6, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { AlignVerticalJustifyCenter as AlignVerticalJustifyCenterIcon };
