"use client";
// Generated from icons/motion/monitor-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorDot as MonitorDotStatic } from "@/registry/default/components/icons/monitor-dot";

export const MonitorDot = /* @__PURE__ */ createAnimatedIcon(MonitorDotStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.1],
        [0.22, 2, -2.6],
        [0.36, 0.4, -3],
        [0.5, 0.3, -0.3],
        [0.66, 2.4, -2.4],
        [0.76, 0.8, -3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [16, 21],
      run: [
        [0],
        [0.12, 0, 0, -6],
        [0.24, 0, 0, 2],
        [0.48, 0, 0, -6],
        [0.64, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { MonitorDot as MonitorDotIcon };
