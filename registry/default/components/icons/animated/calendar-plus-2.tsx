"use client";
// Generated from icons/motion/calendar-plus-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarPlus2 as CalendarPlus2Static } from "@/registry/default/components/icons/calendar-plus-2";

export const CalendarPlus2 = /* @__PURE__ */ createAnimatedIcon(CalendarPlus2Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      origin: [12, 15],
      run: [
        [0],
        [0.1, -2.4, 0, -20],
        [0.22],
        [0.4, -0.8, 0, -14],
        [0.52, 3.2, 0, 35],
        [0.66, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.06],
        [0.14, -0.4, 0, 0, 1.05, 1],
        [0.26],
        [0.46],
        [0.56, 0.8, 0, 0, 1.09, 0.98],
        [0.68, 0, 0, 0, 0.98, 1.01],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarPlus2 as CalendarPlus2Icon };
