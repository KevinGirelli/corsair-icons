"use client";
// Generated from icons/motion/parking-meter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ParkingMeter as ParkingMeterStatic } from "@/registry/default/components/icons/parking-meter";

export const ParkingMeter = /* @__PURE__ */ createAnimatedIcon(ParkingMeterStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0.3],
        [0.19, 0, -0.3],
        [0.31, 0, 0.4],
        [0.45, 0, 0.2],
        [0.59, 0, -0.2, 0, 1.08],
        [0.78, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4],
      origin: [12, 9],
      run: [
        [0],
        [0.12, 0, 0, -7, 1.06],
        [0.22, 0, 0, 3],
        [0.34, 0, 0, 8, 1.08],
        [0.47, 0, 0, 0, 0.94],
        [0.6, 0, 0, -8, 1.1],
        [0.8, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 0.97],
        [0.22, 0, 0, 0, 0.99, 1.01],
        [0.34, 0, 0, 0, 1.03, 0.95],
        [0.47, 0, 0, 0, 1.02, 0.97],
        [0.6, 0, 0, 2, 0.96, 1.08],
        [0.79, 0, 0, -1, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ParkingMeter as ParkingMeterIcon };
