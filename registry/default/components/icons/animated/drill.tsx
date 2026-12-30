"use client";
// Generated from icons/motion/drill.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Drill as DrillStatic } from "@/registry/default/components/icons/drill";

export const Drill = /* @__PURE__ */ createAnimatedIcon(DrillStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [14, 6],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.94, 1],
        [0.18, 0, 0, 0, 1.02, 1],
        [0.28, 0, 0, 0, 0.92, 1],
        [0.38, 0, 0, 0, 1.02, 1],
        [0.51, 0, 0, 0, 0.86, 1],
        [0.65, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [5, 20],
      run: [
        [0],
        [0.09, 0.7, 0, -0.8],
        [0.18, -0.4, 0, 0.5],
        [0.28, 1, 0, -1.4],
        [0.38, -0.6, 0, 0.8],
        [0.51, -1, 0, 1.5],
        [0.65, 1.2, 0, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Drill as DrillIcon };
