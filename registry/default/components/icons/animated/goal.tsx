"use client";
// Generated from icons/motion/goal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Goal as GoalStatic } from "@/registry/default/components/icons/goal";

export const Goal = /* @__PURE__ */ createAnimatedIcon(GoalStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.8, 1],
        [0.22, 0, 0, 0, 1.08, 1],
        [0.45, 0, 0, 0, 0.78, 1.03],
        [0.57, 0, 0, 0, 1.06, 1],
        [0.74, 0, 0, 0, 1.02, 1.1],
        [0.89, 0, 0, 0, 0.95, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.31],
        [0.45, 0, 0, -7],
        [0.66, 0, 0, 1.5],
        [0.8, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.31],
        [0.4, 0, 0, 0, 0.88],
        [0.6],
        [0.72, 0, 0, 0, 1.06],
        [0.88, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Goal as GoalIcon };
