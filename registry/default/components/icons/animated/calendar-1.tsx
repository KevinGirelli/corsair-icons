"use client";
// Generated from icons/motion/calendar-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Calendar1 as Calendar1Static } from "@/registry/default/components/icons/calendar-1";

export const Calendar1 = /* @__PURE__ */ createAnimatedIcon(Calendar1Static, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, -0.9],
        [0.26, 0, 0, -16],
        [0.38, 0, 0, -16],
        [0.5, 0, 0, 16],
        [0.6, 0, 0, 16],
        [0.76, 0, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.048],
        [0.16, 0, -1.4],
        [0.272],
        [0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.06],
        [0.108],
        [0.22, 0, -1.4],
        [0.332],
        [0.86],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Calendar1 as Calendar1Icon };
