"use client";
// Generated from icons/motion/battery-full.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryFull as BatteryFullStatic } from "@/registry/default/components/icons/battery-full";

export const BatteryFull = /* @__PURE__ */ createAnimatedIcon(BatteryFullStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 14],
      run: [
        [0],
        [0.072, 0, 0, 0, 1, 0.2, 0],
        [0.144, 0, 0, 0, 1, 0.2],
        [0.3312, 0, 0, 0, 1, 1.14],
        [0.72],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.14],
        [0.212, 0, 0, 0, 1, 0.2, 0],
        [0.284, 0, 0, 0, 1, 0.2],
        [0.4712, 0, 0, 0, 1, 1.14],
        [0.86],
        [1],
      ],
      easing: ["linear", "linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.28],
        [0.352, 0, 0, 0, 1, 0.2, 0],
        [0.424, 0, 0, 0, 1, 0.2],
        [0.6112, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["linear", "linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [22, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.4, 0.4],
        [0.52, 0, 0, 0, 1, 0.4, 0.4],
        [0.68, 0, 0, 0, 1, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BatteryFull as BatteryFullIcon };
