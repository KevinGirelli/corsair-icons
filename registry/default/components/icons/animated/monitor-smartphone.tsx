"use client";
// Generated from icons/motion/monitor-smartphone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MonitorSmartphone as MonitorSmartphoneStatic } from "@/registry/default/components/icons/monitor-smartphone";

export const MonitorSmartphone = /* @__PURE__ */ createAnimatedIcon(MonitorSmartphoneStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19, 22],
      run: [
        [0],
        [0.08, 0, 0, 7],
        [0.16, 0, 0, -6],
        [0.24, 0, 0, 7],
        [0.34],
        [0.54, 0, 0, 0, 1.06, 0.86],
        [0.7, 0, 0, 0, 1.06, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 19],
      run: [
        [0],
        [0.26],
        [0.46, 0, 0, 7],
        [0.68, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MonitorSmartphone as MonitorSmartphoneIcon };
