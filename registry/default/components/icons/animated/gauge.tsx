"use client";
// Generated from icons/motion/gauge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gauge as GaugeStatic } from "@/registry/default/components/icons/gauge";

export const Gauge = /* @__PURE__ */ createAnimatedIcon(GaugeStatic, {
  archetype: "custom",
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(-90deg) scale(1)", opacity: 1, offset: 0.35 },
        { transform: "translate(0px, 0px) rotate(10deg) scale(1)", opacity: 1, offset: 0.8 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Gauge as GaugeIcon };
