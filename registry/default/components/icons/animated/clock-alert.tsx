"use client";
// Generated from icons/motion/clock-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockAlert as ClockAlertStatic } from "@/registry/default/components/icons/clock-alert";

export const ClockAlert = /* @__PURE__ */ createAnimatedIcon(ClockAlertStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.02, 0.9],
        [0.26, 0, 0, 0, 1.02, 0.9],
        [0.36],
        [0.5],
        [0.58, -1.2, 0, -9],
        [0.76, -1, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.4],
        [0.28, 0, 0.4],
        [0.38, 0, 0, -18],
        [0.5, 0, 0, -18],
        [0.58, -0.8, 0, 28],
        [0.74, -0.6, 0, 20],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [20, 17],
      run: [
        [0],
        [0.52],
        [0.6, 0, -0.6, 0, 1, 1.1],
        [0.66, 0, 0.2, 0, 1, 1.1],
        [0.72, 0, -0.3, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.52],
        [0.62, 0, 1.3],
        [0.7, 0, 0.2],
        [0.78, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ClockAlert as ClockAlertIcon };
