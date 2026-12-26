"use client";
// Generated from icons/motion/clock-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockPlus as ClockPlusStatic } from "@/registry/default/components/icons/clock-plus";

export const ClockPlus = /* @__PURE__ */ createAnimatedIcon(ClockPlusStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19, 22],
      run: [
        [0],
        [0.12, 0, 0.8],
        [0.24, 0, -0.9],
        [0.36, 0, -0.9, -13],
        [0.44, 0, -0.9, -13],
        [0.56, 0, -0.9, 13],
        [0.66, 0, -0.9, 13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -22],
        [0.62, 0, 0, -22],
        [0.76, 0, 0, 24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.24, 0, -0.5],
        [0.44, 0, -0.5],
        [0.56, 0, -0.5, -7],
        [0.68, 0, -0.5, -7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ClockPlus as ClockPlusIcon };
