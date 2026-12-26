"use client";
// Generated from icons/motion/calendar-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarSearch as CalendarSearchStatic } from "@/registry/default/components/icons/calendar-search";

export const CalendarSearch = /* @__PURE__ */ createAnimatedIcon(CalendarSearchStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2, 5],
      origin: [18, 17],
      run: [
        [0],
        [0.07, -1, -1.3],
        [0.24, -4.5, -1.8, 0, 0.88],
        [0.46, -0.2, -0.7],
        [0.52, -0.2, -0.7],
        [0.63, -3.2, -1.8, 0, 0.88],
        [0.78, -3.2, -1.8, 0, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.564],
        [0.6768, 0, -1.5],
        [0.7896, 0, 0.3],
        [0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.06],
        [0.624],
        [0.7368, 0, -1.5],
        [0.8496, 0, 0.3],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarSearch as CalendarSearchIcon };
