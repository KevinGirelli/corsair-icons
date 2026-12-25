"use client";
// Generated from icons/motion/circle-pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePause as CirclePauseStatic } from "@/registry/default/components/icons/circle-pause";

export const CirclePause = /* @__PURE__ */ createAnimatedIcon(CirclePauseStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, -2],
        [0.36, 0.7],
        [0.54, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2, 2],
        [0.36, -0.7],
        [0.54, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.46, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CirclePause as CirclePauseIcon };
