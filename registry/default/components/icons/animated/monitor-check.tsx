"use client";
// Generated from icons/motion/monitor-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorCheck as MonitorCheckStatic } from "@/registry/default/components/icons/monitor-check";

export const MonitorCheck = /* @__PURE__ */ createAnimatedIcon(MonitorCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.12, 0, 0, -12],
        [0.26, 0, 0, 12],
        [0.38, 0, 0, -8],
        [0.48, 0, 0, 0, 0.85],
        [0.6, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.46],
        [0.55, 0, 0, 0, 1.05, 0.93],
        [0.7, 0, -2],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MonitorCheck as MonitorCheckIcon };
