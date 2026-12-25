"use client";
// Generated from icons/motion/case-upper.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CaseUpper as CaseUpperStatic } from "@/registry/default/components/icons/case-upper";

export const CaseUpper = /* @__PURE__ */ createAnimatedIcon(CaseUpperStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [6.5, 16],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.88],
        [0.24, -0.8, 0, 0, 1.1],
        [0.31, -0.1, 0, 0, 1.1],
        [0.38, -0.9, 0, 0, 1.1],
        [0.45, -0.1, 0, 0, 1.08],
        [0.56, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [17.5, 16],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 0.88],
        [0.5, 0.8, 0, 0, 1.16],
        [0.58, 0.1, 0, 0, 1.16],
        [0.66, 0.9, 0, 0, 1.16],
        [0.74, 0.1, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { CaseUpper as CaseUpperIcon };
