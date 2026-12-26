"use client";
// Generated from icons/motion/alarm-clock-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlarmClockOff as AlarmClockOffStatic } from "@/registry/default/components/icons/alarm-clock-off";

export const AlarmClockOff = /* @__PURE__ */ createAnimatedIcon(AlarmClockOffStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 5],
      run: [
        [0],
        [0.08, -0.5, -0.5],
        [0.16, 0.5, 0.5],
        [0.32],
        [0.4, -1, -1],
        [0.48, 1, 1],
        [0.56, -1, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.12, 0.5, -0.5],
        [0.22],
        [0.36],
        [0.52, 1.2, -1.2],
        [0.62, 1.2, -1.2],
        [0.74, -0.2, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { AlarmClockOff as AlarmClockOffIcon };
