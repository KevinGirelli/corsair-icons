"use client";
// Generated from icons/motion/battery-low.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryLow as BatteryLowStatic } from "@/registry/default/components/icons/battery-low";

export const BatteryLow = /* @__PURE__ */ createAnimatedIcon(BatteryLowStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6, 14],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.25, 0.25],
        [0.36, 0, 0, 0, 1, 1.1],
        [0.54, 0, 0, 0, 1, 0.25, 0.25],
        [0.72, 0, 0, 0, 1, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BatteryLow as BatteryLowIcon };
