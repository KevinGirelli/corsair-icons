"use client";
// Generated from icons/motion/alarm-smoke.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmSmoke as AlarmSmokeStatic } from "@/registry/default/components/icons/alarm-smoke";

export const AlarmSmoke = /* @__PURE__ */ createAnimatedIcon(AlarmSmokeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.1376, 0.9, -0.4],
        [0.2924, -0.7, -0.8],
        [0.5676, 0.5, -0.4],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.06],
        [0.1976, 0.9, -0.4],
        [0.3524, -0.7, -0.8],
        [0.6276, 0.5, -0.4],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.12],
        [0.2576, 0.9, -0.4],
        [0.4124, -0.7, -0.8],
        [0.6876, 0.5, -0.4],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [2, 3],
      origin: [12, 3],
      run: [
        [0],
        [0.28],
        [0.36, 0, -0.4, 6],
        [0.45, 0, -0.4, -6],
        [0.54, 0, -0.4, 6],
        [0.63, 0, -0.4, -6],
        [0.72, 0, 0, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { AlarmSmoke as AlarmSmokeIcon };
