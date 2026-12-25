"use client";
// Generated from icons/motion/monitor-pc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorPc as MonitorPcStatic } from "@/registry/default/components/icons/monitor-pc";

export const MonitorPc = /* @__PURE__ */ createAnimatedIcon(MonitorPcStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 5],
      run: [
        [0],
        [0.12, -1.4],
        [0.22, 0.8],
        [0.42, -1.6],
        [0.54, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [6, 2, 3, 4],
      origin: [22, 21],
      run: [
        [0],
        [0.18],
        [0.3, 0, 0, 4],
        [0.42],
        [0.5],
        [0.66, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MonitorPc as MonitorPcIcon };
