"use client";
// Generated from icons/motion/battery-charging.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryCharging as BatteryChargingStatic } from "@/registry/default/components/icons/battery-charging";

export const BatteryCharging = /* @__PURE__ */ createAnimatedIcon(BatteryChargingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.16, 1.3],
        [0.28, -0.2],
        [0.46, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0.15],
        [0.28, 0, 0, 0, 1.14, 1.14, 0.15],
        [0.34, 0, 0, 0, 1.14],
        [0.42, 0, 0, 0, 1.14, 1.14, 0.3],
        [0.48, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "steps(1, end)", "steps(1, end)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.46, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.28],
        [0.46, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BatteryCharging as BatteryChargingIcon };
