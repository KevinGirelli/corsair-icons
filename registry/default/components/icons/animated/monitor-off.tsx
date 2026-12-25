"use client";
// Generated from icons/motion/monitor-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorOff as MonitorOffStatic } from "@/registry/default/components/icons/monitor-off";

export const MonitorOff = /* @__PURE__ */ createAnimatedIcon(MonitorOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.2],
        [0.28, 0, 0, 0, 0.55],
        [0.42, 0, 0, 0, 0.55],
        [0.56],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0, 1, 3],
      run: [
        [0],
        [0.52],
        [0.68, 1, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.52],
        [0.68, -1, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { MonitorOff as MonitorOffIcon };
