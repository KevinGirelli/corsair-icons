"use client";
// Generated from icons/motion/timer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Timer as TimerStatic } from "@/registry/default/components/icons/timer";

export const Timer = /* @__PURE__ */ createAnimatedIcon(TimerStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.08, 0, 1],
        [0.18],
        [0.6],
        [0.67, 0, 1],
        [0.76, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0, 0, 0, -360],
        [0.08, 0, 0, -368],
        [0.14, 0, 0, -368],
        [0.66, 0, 0.6],
        [0.71, 0, 0.8, 6],
        [0.77, 0, 0.8, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.03, 0.96],
        [0.2],
        [0.6],
        [0.68, 0, 0, 0, 1.06, 0.91],
        [0.76, 0, 0, 0, 1.06, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Timer as TimerIcon };
