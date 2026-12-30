"use client";
// Generated from icons/motion/sun-snow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SunSnow as SunSnowStatic } from "@/registry/default/components/icons/sun-snow";

export const SunSnow = /* @__PURE__ */ createAnimatedIcon(SunSnowStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 7, 9, 10],
      origin: [10, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.1],
        [0.3, 0, 0, 0, 0.92, 0.92, 0.45],
        [0.47, 0, 0, 0, 1.12],
        [0.64, 0, 0, 0, 0.9, 0.9, 0.4],
        [0.82, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [10, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.06],
        [0.3, 0, 0, 0, 0.96],
        [0.47, 0, 0, 0, 1.08],
        [0.64, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3, 4, 5, 6, 8],
      origin: [15, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.96],
        [0.3, 0, 0, 0, 1.06],
        [0.47, 0, 0, 0, 0.94],
        [0.64, 0, 0, 0, 1.09],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { SunSnow as SunSnowIcon };
