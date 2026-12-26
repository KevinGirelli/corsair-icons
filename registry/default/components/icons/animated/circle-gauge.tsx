"use client";
// Generated from icons/motion/circle-gauge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleGauge as CircleGaugeStatic } from "@/registry/default/components/icons/circle-gauge";

export const CircleGauge = /* @__PURE__ */ createAnimatedIcon(CircleGaugeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 20],
        [0.2, 0, 0, 4],
        [0.3, 0, 0, 24],
        [0.42, 0, 0, 2],
        [0.56, 0, 0, 45],
        [0.72, 0, 0, 43],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.42],
        [0.52, 0, 0, 0, 1.18],
        [0.6, 0, 0, 0, 1.02],
        [0.68, 0, 0, 0, 1.18],
        [0.76, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [10.87, 13.13],
      run: [
        [0],
        [0.42],
        [0.52, 0, 0, 0, 1.1],
        [0.6, 0, 0, 0, 1.01],
        [0.68, 0, 0, 0, 1.1],
        [0.76, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CircleGauge as CircleGaugeIcon };
