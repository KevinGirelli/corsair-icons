"use client";
// Generated from icons/motion/power-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PowerOff as PowerOffStatic } from "@/registry/default/components/icons/power-off";

export const PowerOff = /* @__PURE__ */ createAnimatedIcon(PowerOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 2],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.32, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.24],
        [0.32, 0, 0, 0, 1, 1, 0.15],
        [0.44, 0, 0, 0, 1, 1, 0.85],
        [0.52, 0, 0, 0, 1, 1, 0.2],
        [0.66, 0, 0, 0, 1, 1, 0.35],
        [1],
      ],
      easing: ["linear", "linear", "linear", "linear", "linear", ""],
    },
  ],
});
export { PowerOff as PowerOffIcon };
