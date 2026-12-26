"use client";
// Generated from icons/motion/alarm-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmClock as AlarmClockStatic } from "@/registry/default/components/icons/alarm-clock";

export const AlarmClock = /* @__PURE__ */ createAnimatedIcon(AlarmClockStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.08, -0.9, 0, -6],
        [0.18, -0.4, 0, 5],
        [0.28, 0.1, 0, -5],
        [0.38, 0.5, 0, 5],
        [0.5, 0.6, 0, 8],
        [0.68, 0.6, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.0672, 0, -1.2],
        [0.1344],
        [0.2112, 0, -1.2],
        [0.288],
        [0.3648, 0, -1.2],
        [0.48, 0, 0.4],
        [0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.04],
        [0.1072, 0, -1.2],
        [0.1744],
        [0.2512, 0, -1.2],
        [0.328],
        [0.4048, 0, -1.2],
        [0.52, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.36],
        [0.48, 0, 0, -40],
        [0.56, 0, 0, 20],
        [0.64, 0, 0, -30],
        [0.72, 0, 0, 10],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { AlarmClock as AlarmClockIcon };
