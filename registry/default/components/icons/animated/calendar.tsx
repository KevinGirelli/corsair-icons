"use client";
// Generated from icons/motion/calendar.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Calendar as CalendarStatic } from "@/registry/default/components/icons/calendar";

export const Calendar = /* @__PURE__ */ createAnimatedIcon(CalendarStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [3, 9],
      run: [
        [0],
        [0.3, 0, 8, 0, 1, 1, 0],
        [0.38, 0, 0, 0, 0.15, 0.15, 0],
        [0.41, 0, 0, 0, 0.2],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 3],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.98, 1.08],
        [0.48, 0, 0, 0, 1.01, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.2],
        [0.382, 0, -1.7],
        [0.592, 0, 0.6],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.28],
        [0.462, 0, -1.7],
        [0.672, 0, 0.6],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
  tone: [2],
});
export { Calendar as CalendarIcon };
