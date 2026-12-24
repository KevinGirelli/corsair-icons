"use client";
// Generated from icons/motion/gauge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gauge as GaugeStatic } from "@/registry/default/components/icons/gauge";

export const Gauge = /* @__PURE__ */ createAnimatedIcon(GaugeStatic, {
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.35, 0, 0, -90],
        [0.8, 0, 0, 10],
        [1],
      ],
    },
  ],
});
export { Gauge as GaugeIcon };
