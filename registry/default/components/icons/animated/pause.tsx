"use client";
// Generated from icons/motion/pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pause as PauseStatic } from "@/registry/default/components/icons/pause";

export const Pause = /* @__PURE__ */ createAnimatedIcon(PauseStatic, {
  duration: 550,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1650,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.2236, 0, -2, 0, 0.97, 1.03],
        [0.43, 0, 1, 0, 1.04, 0.89],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.14],
        [0.3636, 0, -2, 0, 0.97, 1.03],
        [0.57, 0, 1, 0, 1.04, 0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
  tone: [0, 1],
});
export { Pause as PauseIcon };
