"use client";
// Generated from icons/motion/align-horizontal-justify-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalJustifyStart as AlignHorizontalJustifyStartStatic } from "@/registry/default/components/icons/align-horizontal-justify-start";

export const AlignHorizontalJustifyStart = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalJustifyStartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.26, 2.8],
        [0.38, 3],
        [0.52, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.26, 1.4],
        [0.38, 1.5],
        [0.5, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.46],
        [0.56, -2.2],
        [0.74, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { AlignHorizontalJustifyStart as AlignHorizontalJustifyStartIcon };
