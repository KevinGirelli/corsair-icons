"use client";
// Generated from icons/motion/timer-reset.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TimerReset as TimerResetStatic } from "@/registry/default/components/icons/timer-reset";

export const TimerReset = /* @__PURE__ */ createAnimatedIcon(TimerResetStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.1, 0, 0, -14],
        [0.2, 0, 0, 74],
        [0.32, 0, 0, 96],
        [0.46, 0, 0, 96],
        [0.66, 0, 0, -16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.31, 0, -1.4],
        [0.37, 0, -0.4],
        [0.43, 0, -1.4],
        [0.52],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.46, 0, 0, 7],
        [0.66, 0, 0, -20],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { TimerReset as TimerResetIcon };
