"use client";
// Generated from icons/motion/calendar-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarCheck as CalendarCheckStatic } from "@/registry/default/components/icons/calendar-check";

export const CalendarCheck = /* @__PURE__ */ createAnimatedIcon(CalendarCheckStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [11, 17],
      run: [
        [0],
        [0.14, 0, 0.8, 0, 1.04, 0.84],
        [0.32, 0, 0.8, 0, 1.04, 0.84],
        [0.39, 0, 0.8, 7, 1.04, 0.84],
        [0.46, 0, 0.8, -7, 1.04, 0.84],
        [0.52, 0, 0.8, 0, 1.04, 0.84],
        [0.68, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.46],
        [0.6072, 0, -1.5],
        [0.736, 0, 0.3],
        [0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.07],
        [0.53],
        [0.6772, 0, -1.5],
        [0.806, 0, 0.3],
        [0.99],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarCheck as CalendarCheckIcon };
