"use client";
// Generated from icons/motion/car-battery.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CarBattery as CarBatteryStatic } from "@/registry/default/components/icons/car-battery";

export const CarBattery = /* @__PURE__ */ createAnimatedIcon(CarBatteryStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 19],
      run: [
        [0],
        [0.48, 0, 0, 0, 1.01, 0.97],
        [0.6, 0, -1.7, 0, 0.98, 1.05],
        [0.72, 0, 0.3, 0, 1.03, 0.95],
        [0.85, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [6, 7],
      run: [
        [0],
        [0.09, 0, -0.1, -5, 1, 1.1],
        [0.2],
        [0.3, 0, -0.1, 5, 1, 1.1],
        [0.42],
        [0.6, 0, -0.15, -5, 1, 1.1],
        [0.78, 0, -0.1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [18, 7],
      run: [
        [0],
        [0.11, 0, -0.1, 5, 1, 1.1],
        [0.22],
        [0.32, 0, -0.1, -5, 1, 1.1],
        [0.44],
        [0.62, 0, -0.15, 5, 1, 1.1],
        [0.8, 0, -0.1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [8, 13],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.08],
        [0.21, 0, 0, 0, 0.9],
        [0.31, 0, -0.2, 0, 1.08],
        [0.46, 0, 0, 0, 0.9],
        [0.61, 0, 0, 8, 1.08],
        [0.8, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1],
      origin: [16, 13],
      run: [
        [0],
        [0.13, 0, 0, 8, 1.08],
        [0.24, 0, 0, 0, 0.9],
        [0.34, 0, 0, -8, 1.08],
        [0.46, 0, 0, 0, 0.9],
        [0.63, 0, 0, 8, 1.08],
        [0.82, 0, 0, -3, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { CarBattery as CarBatteryIcon };
