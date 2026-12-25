"use client";
// Generated from icons/motion/monitor-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorCog as MonitorCogStatic } from "@/registry/default/components/icons/monitor-cog";

export const MonitorCog = /* @__PURE__ */ createAnimatedIcon(MonitorCogStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 11],
      origin: [18, 6],
      run: [
        [0, 0, 0, -180],
        [0.3, 0, 0, -50],
        [0.52],
        [0.7, 0, 0, 19],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.25, 0.5, 0.5, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.44],
        [0.72, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { MonitorCog as MonitorCogIcon };
