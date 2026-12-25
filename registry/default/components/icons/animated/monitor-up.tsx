"use client";
// Generated from icons/motion/monitor-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorUp as MonitorUpStatic } from "@/registry/default/components/icons/monitor-up";

export const MonitorUp = /* @__PURE__ */ createAnimatedIcon(MonitorUpStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 0],
      origin: [12, 13],
      run: [
        [0],
        [0.14, 0, 0.9],
        [0.3, 0, -0.9],
        [0.42, 0, -0.9, -13],
        [0.6, 0, -0.9, 13],
        [0.72, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      run: [
        [0],
        [0.16, 0, 1],
        [0.44, 0, -1],
        [0.7, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { MonitorUp as MonitorUpIcon };
