"use client";
// Generated from icons/motion/timer-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TimerOff as TimerOffStatic } from "@/registry/default/components/icons/timer-off";

export const TimerOff = /* @__PURE__ */ createAnimatedIcon(TimerOffStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.07, 0, 0, 20],
        [0.17, 0, 0, 20],
        [0.24, 0, 0, 40],
        [0.34, 0, 0, 40],
        [0.41, 0, 0, 60],
        [0.72, 0, 0, 60],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.42],
        [0.52, -1.4, 1.4],
        [0.72, -1.2, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.44],
        [0.52, 0.85, 0.85],
        [0.62, -0.4, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { TimerOff as TimerOffIcon };
