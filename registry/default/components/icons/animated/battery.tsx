"use client";
// Generated from icons/motion/battery.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Battery as BatteryStatic } from "@/registry/default/components/icons/battery";

export const Battery = /* @__PURE__ */ createAnimatedIcon(BatteryStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [6, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.06, 0, 0, 0, 1, 0.4, 0],
        [0.14],
        [0.42, 8],
        [0.5, 8, 0, 0, 1, 0.4, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", ""],
    },
    {
      parts: [0],
      origin: [22, 12],
      run: [
        [0],
        [0.4],
        [0.52, 1.2, 0, 0, 1, 1.15],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.38],
        [0.52, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  add: [
    [
      "path",
      { d: "M6 10v4", opacity: "0" },
    ],
  ],
});
export { Battery as BatteryIcon };
