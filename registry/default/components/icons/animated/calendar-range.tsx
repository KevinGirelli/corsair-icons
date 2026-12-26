"use client";
// Generated from icons/motion/calendar-range.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarRange as CalendarRangeStatic } from "@/registry/default/components/icons/calendar-range";

export const CalendarRange = /* @__PURE__ */ createAnimatedIcon(CalendarRangeStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [17, 13],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.88, 1],
        [0.24, 0, 0, 0, 1.2, 1],
        [0.72, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [6],
      run: [
        [0],
        [0.14],
        [0.26, -1],
        [0.72, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [7, 17],
      run: [
        [0],
        [0.3],
        [0.38, 0, 0, 0, 0.88, 1],
        [0.52, 0, 0, 0, 1.2, 1],
        [0.74, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [7],
      run: [
        [0],
        [0.37],
        [0.49, 1],
        [0.74, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.1],
        [0.26, 0, 0, 0, 1.04, 1],
        [0.38, 0, 0, 0, 1.04, 1],
        [0.52, 0, 0, 0, 1.08, 0.98],
        [0.76, 0, 0, 0, 1.08, 0.98],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarRange as CalendarRangeIcon };
