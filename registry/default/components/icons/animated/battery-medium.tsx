"use client";
// Generated from icons/motion/battery-medium.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryMedium as BatteryMediumStatic } from "@/registry/default/components/icons/battery-medium";

export const BatteryMedium = /* @__PURE__ */ createAnimatedIcon(BatteryMediumStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.068, 0, 0, 0, 1, 0.2, 0],
        [0.136, 0, 0, 0, 1, 0.2],
        [0.3128, 0, 0, 0, 1, 1.14],
        [0.68],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.12],
        [0.188, 0, 0, 0, 1, 0.2, 0],
        [0.256, 0, 0, 0, 1, 0.2],
        [0.4328, 0, 0, 0, 1, 1.14],
        [0.8],
        [1],
      ],
      easing: ["linear", "linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [14, 14],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.44, 0, 0, 0, 1, 0.15, 0],
        [0.58, 0, 0, 0, 1, 0.75, 0.8],
        [0.68, 0, 0, 0, 1, 0.35, 0.6],
        [0.76, 0, 0, 0, 1, 0.5, 0.6],
        [0.9, 0, 0, 0, 1, 0.1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M14 10v4", opacity: "0" },
    ],
  ],
});
export { BatteryMedium as BatteryMediumIcon };
