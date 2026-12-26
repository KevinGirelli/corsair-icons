"use client";
// Generated from icons/motion/calendar-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarOff as CalendarOffStatic } from "@/registry/default/components/icons/calendar-off";

export const CalendarOff = /* @__PURE__ */ createAnimatedIcon(CalendarOffStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [4, 3],
      run: [
        [0],
        [0.16, -1.4, -1.4],
        [0.36, 1.4, 1.4],
        [0.56, -0.9, -0.9],
        [0.76, 0.5, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0, 2, 5],
      run: [
        [0],
        [0.05],
        [0.2, -1.4, -1.4],
        [0.4, 1.4, 1.4],
        [0.6, -0.9, -0.9],
        [0.8, 0.5, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { CalendarOff as CalendarOffIcon };
