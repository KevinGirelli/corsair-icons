"use client";
// Generated from icons/motion/align-horizontal-justify-center.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalJustifyCenter as AlignHorizontalJustifyCenterStatic } from "@/registry/default/components/icons/align-horizontal-justify-center";

export const AlignHorizontalJustifyCenter = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalJustifyCenterStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, -2.6],
        [0.3, 0.6],
        [0.44, -1.4],
        [0.58, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16, 2.6],
        [0.3, -0.6],
        [0.44, 1.4],
        [0.58, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.28],
        [0.36, 0, 0, 0, 1, 1.14],
        [0.48],
        [0.56],
        [0.64, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { AlignHorizontalJustifyCenter as AlignHorizontalJustifyCenterIcon };
