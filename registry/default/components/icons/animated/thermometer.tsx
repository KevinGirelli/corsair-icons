"use client";
// Generated from icons/motion/thermometer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Thermometer as ThermometerStatic } from "@/registry/default/components/icons/thermometer";

export const Thermometer = /* @__PURE__ */ createAnimatedIcon(ThermometerStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 18.5],
      run: [
        [0],
        [0.09, 0, 0, -10],
        [0.18, 0, 0, 10],
        [0.27, 0, 0, -12],
        [0.36, 0, 0, 9],
        [0.6, 0, 0, -3, 1, 1.08],
        [0.8, 0, 0, 4, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.36],
        [0.6, 0, -1],
        [0.8, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Thermometer as ThermometerIcon };
