"use client";
// Generated from icons/motion/square-activity.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareActivity as SquareActivityStatic } from "@/registry/default/components/icons/square-activity";

export const SquareActivity = /* @__PURE__ */ createAnimatedIcon(SquareActivityStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.82],
        [0.26, 0, 0, 0, 1, 0.84],
        [0.33, 0.5, 0, 0, 1, 1.08],
        [0.4, -0.5, 0, 0, 1, 0.8],
        [0.48, 0.5, 0, 0, 1, 1.08],
        [0.68, 0, 0, 0, 1, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.5],
        [0.62, 0, 0, 0, 0.92],
        [0.7, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquareActivity as SquareActivityIcon };
