"use client";
// Generated from icons/motion/calendar.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Calendar as CalendarStatic } from "@/registry/default/components/icons/calendar";

export const Calendar = /* @__PURE__ */ createAnimatedIcon(CalendarStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.3, 0, -1.5],
        [0.6],
        [1],
      ],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.3],
        [0.6, 0, -1.5],
        [0.9],
        [1],
      ],
    },
  ],
});
export { Calendar as CalendarIcon };
