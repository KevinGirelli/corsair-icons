"use client";
// Generated from icons/motion/monitor-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorX as MonitorXStatic } from "@/registry/default/components/icons/monitor-x";

export const MonitorX = /* @__PURE__ */ createAnimatedIcon(MonitorXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0.6, 0, 0.82],
        [0.22, 0, -0.6, 0, 1.14],
        [0.3, 0, -0.6, 0, 1.08],
        [0.62, 0, 1.1, 0, 1, 1.06],
        [0.74, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.18],
        [0.28, 0, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MonitorX as MonitorXIcon };
