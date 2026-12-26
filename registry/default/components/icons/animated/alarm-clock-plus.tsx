"use client";
// Generated from icons/motion/alarm-clock-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmClockPlus as AlarmClockPlusStatic } from "@/registry/default/components/icons/alarm-clock-plus";

export const AlarmClockPlus = /* @__PURE__ */ createAnimatedIcon(AlarmClockPlusStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 13],
      run: [
        [0],
        [0.06, 0, 0, 6],
        [0.12, 0, 0, -6],
        [0.18, 0, 0, 6],
        [0.27],
        [0.44, 0, 0, -40],
        [0.7, 0, 0, -37],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [5, 6],
      origin: [12, 13],
      run: [
        [0],
        [0.18],
        [0.28, 0, 0, 0, 0.76],
        [0.4, 0, 0, 0, 1.06],
        [0.7, 0, 0, 0, 0.95],
        [0.8, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.05, 0, -1.2],
        [0.1],
        [0.15, 0, -1.2],
        [0.24, 0, 0.4],
        [0.44, 0, 0.9],
        [0.7, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { AlarmClockPlus as AlarmClockPlusIcon };
