"use client";
// Generated from icons/motion/monitor-pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorPause as MonitorPauseStatic } from "@/registry/default/components/icons/monitor-pause";

export const MonitorPause = /* @__PURE__ */ createAnimatedIcon(MonitorPauseStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.2, -2.4],
        [0.44, 0.5, 0, 6],
        [0.62, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.2, -1.6],
        [0.44, 1, 0, 6],
        [0.62, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, -1.5],
        [0.44, 0, 0, 6],
        [0.62, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { MonitorPause as MonitorPauseIcon };
