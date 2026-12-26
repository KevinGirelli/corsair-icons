"use client";
// Generated from icons/motion/alarm-clock-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmClockCheck as AlarmClockCheckStatic } from "@/registry/default/components/icons/alarm-clock-check";

export const AlarmClockCheck = /* @__PURE__ */ createAnimatedIcon(AlarmClockCheckStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.03, 1.05],
        [0.34, 0, 0, 0, 1.06, 1.09],
        [0.44, 0, 0, 0, 1.06, 1.09],
        [0.54, 0, 0, 0, 1.04, 0.9],
        [0.7, 0, 0, 0, 1.02, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.192, 0, -0.9],
        [0.3456, 0, -1.5],
        [0.4992, 0, -1.5],
        [0.5952, 0, 1],
        [0.7488, 0, 0.7],
        [0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.04],
        [0.232, 0, -0.9],
        [0.3856, 0, -1.5],
        [0.5392, 0, -1.5],
        [0.6352, 0, 1],
        [0.7888, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [11, 15],
      run: [
        [0],
        [0.18, 0, -0.5],
        [0.34, 0, -1.4, 0, 1.1],
        [0.4, 0, -1.4, 0, 1.1],
        [0.5, 0, 1.2, 0, 0.84],
        [0.7, 0, 0.8, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { AlarmClockCheck as AlarmClockCheckIcon };
