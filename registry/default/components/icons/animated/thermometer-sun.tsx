"use client";
// Generated from icons/motion/thermometer-sun.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ThermometerSun as ThermometerSunStatic } from "@/registry/default/components/icons/thermometer-sun";

export const ThermometerSun = /* @__PURE__ */ createAnimatedIcon(ThermometerSunStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 18.5],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.03],
        [0.29, 0, 0, 0, 1, 0.97],
        [0.45, 0, 0, 0, 1, 1.06],
        [0.61, 0, 0, 0, 1, 0.98],
        [0.79, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 2, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.05],
        [0.29, 0, 0, 0, 0.95, 0.95, 0.5],
        [0.45, 0, 0, 0, 1.08],
        [0.61, 0, 0, 0, 0.93, 0.93, 0.4],
        [0.79, 0, 0, 0, 1.13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.98],
        [0.29, 0, 0, 0, 1.03],
        [0.45, 0, 0, 0, 0.97],
        [0.61, 0, 0, 0, 1.04],
        [0.79, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { ThermometerSun as ThermometerSunIcon };
