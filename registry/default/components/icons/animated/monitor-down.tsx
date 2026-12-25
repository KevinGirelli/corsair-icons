"use client";
// Generated from icons/motion/monitor-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorDown as MonitorDownStatic } from "@/registry/default/components/icons/monitor-down";

export const MonitorDown = /* @__PURE__ */ createAnimatedIcon(MonitorDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, 0, -0.6],
        [0.2, 0, -0.3],
        [0.32, 0, -0.9],
        [0.44, 0, -0.9],
        [0.55, 0, 1],
        [0.65, 0, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3, 4],
      run: [
        [0],
        [0.49],
        [0.55, 0, 0.4],
        [0.65, 0, 1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MonitorDown as MonitorDownIcon };
