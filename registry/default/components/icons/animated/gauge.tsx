"use client";
// Generated from icons/motion/gauge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gauge as GaugeStatic } from "@/registry/default/components/icons/gauge";

export const Gauge = /* @__PURE__ */ createAnimatedIcon(GaugeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.26, 0, 0, -95],
        [0.34, 0, 0, -95],
        [0.6, 0, 0, 30],
        [0.68, 0, 0, 20],
        [0.76, 0, 0, 27],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { Gauge as GaugeIcon };
