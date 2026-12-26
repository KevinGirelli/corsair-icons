"use client";
// Generated from icons/motion/calendar-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarHeart as CalendarHeartStatic } from "@/registry/default/components/icons/calendar-heart";

export const CalendarHeart = /* @__PURE__ */ createAnimatedIcon(CalendarHeartStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 21],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.09],
        [0.2],
        [0.36, 0, 0, 0, 0.82],
        [0.46, 0, 0, 0, 0.82],
        [0.56, 0, 0, 0, 1.14],
        [0.66, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [3, 21],
      run: [
        [0],
        [0.42],
        [0.54, -0.5, 0, -6],
        [0.66, 0, 0, -4],
        [0.76, 0, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CalendarHeart as CalendarHeartIcon };
