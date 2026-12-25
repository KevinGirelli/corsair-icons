"use client";
// Generated from icons/motion/monitor-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorPlay as MonitorPlayStatic } from "@/registry/default/components/icons/monitor-play";

export const MonitorPlay = /* @__PURE__ */ createAnimatedIcon(MonitorPlayStatic, {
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
        [0.2, 3, 0, 0, 1, 1, 0],
        [0.24, -3, 0, 0, 1, 1, 0],
        [0.48, 0.4, 0, 6],
        [0.66, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -1],
        [0.3],
        [0.48, 0, 0, 6],
        [0.66, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MonitorPlay as MonitorPlayIcon };
