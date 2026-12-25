"use client";
// Generated from icons/motion/step-forward.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StepForward as StepForwardStatic } from "@/registry/default/components/icons/step-forward";

export const StepForward = /* @__PURE__ */ createAnimatedIcon(StepForwardStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 1.1],
        [0.28, -0.3],
        [0.4, 1.4],
        [0.56, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.2, 1.2],
        [0.34, 1.2],
        [0.46, 2.4],
        [0.64, 2.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { StepForward as StepForwardIcon };
