"use client";
// Generated from icons/motion/monitor-stop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorStop as MonitorStopStatic } from "@/registry/default/components/icons/monitor-stop";

export const MonitorStop = /* @__PURE__ */ createAnimatedIcon(MonitorStopStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 10],
      run: [
        [0],
        [0.1, -1, 0, -14],
        [0.2, 1, 0, 14],
        [0.3, -1, 0, -14],
        [0.4, 1, 0, 14],
        [0.74, 1, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.42],
        [0.6, 0, 0, -7],
        [0.74, 0, 0, -7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { MonitorStop as MonitorStopIcon };
