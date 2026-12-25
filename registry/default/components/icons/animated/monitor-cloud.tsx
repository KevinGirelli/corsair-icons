"use client";
// Generated from icons/motion/monitor-cloud.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorCloud as MonitorCloudStatic } from "@/registry/default/components/icons/monitor-cloud";

export const MonitorCloud = /* @__PURE__ */ createAnimatedIcon(MonitorCloudStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.3, -2.4],
        [0.62, 2.3, 0, 0, 1.05, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.36, 0, 0, -6],
        [0.68, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { MonitorCloud as MonitorCloudIcon };
