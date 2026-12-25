"use client";
// Generated from icons/motion/battery-warning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryWarning as BatteryWarningStatic } from "@/registry/default/components/icons/battery-warning";

export const BatteryWarning = /* @__PURE__ */ createAnimatedIcon(BatteryWarningStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [10, 7],
      run: [
        [0],
        [0.18, 0, -1.6],
        [0.32, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [10, 18],
      run: [
        [0],
        [0.28],
        [0.36, 0, 0, 0, 1.25, 0.78],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.28],
        [0.42, 1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.28],
        [0.42, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BatteryWarning as BatteryWarningIcon };
