"use client";
// Generated from icons/motion/calendar-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarCog as CalendarCogStatic } from "@/registry/default/components/icons/calendar-cog";

export const CalendarCog = /* @__PURE__ */ createAnimatedIcon(CalendarCogStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4, 5, 6, 7, 8, 12],
      origin: [18, 18],
      run: [
        [0, 0, 0, -135],
        [0.1, 0, 0, -150],
        [0.24, 0, 0, -90],
        [0.38, 0, 0, -68],
        [0.45, 0, 0, -80],
        [0.52, 0, 0, -66],
        [0.6, 0, 0, -80],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2, 9, 10, 11],
      run: [
        [0],
        [0.36],
        [0.42, -0.6],
        [0.49, 0.6],
        [0.56, -0.6],
        [0.62],
        [0.76, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CalendarCog as CalendarCogIcon };
