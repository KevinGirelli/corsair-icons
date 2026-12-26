"use client";
// Generated from icons/motion/calendar-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarClock as CalendarClockStatic } from "@/registry/default/components/icons/calendar-clock";

export const CalendarClock = /* @__PURE__ */ createAnimatedIcon(CalendarClockStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 16.2],
      run: [
        [0, 0, 0, -360],
        [0.1, 0, 0, -318],
        [0.2, 0, 0, -350],
        [0.32, 0, 0, -306],
        [0.42, 0, 0, -340],
        [0.5, 0, 0, -340],
        [0.76, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2, 3, 4],
      run: [
        [0],
        [0.6],
        [0.74, 0, -1.5],
        [0.84, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarClock as CalendarClockIcon };
