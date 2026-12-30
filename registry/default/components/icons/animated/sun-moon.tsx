"use client";
// Generated from icons/motion/sun-moon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SunMoon as SunMoonStatic } from "@/registry/default/components/icons/sun-moon";

export const SunMoon = /* @__PURE__ */ createAnimatedIcon(SunMoonStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -8, 1.06],
        [0.32, 0, 0, 0, 0.9, 0.9, 0.4],
        [0.5, 0, 0, 8, 1.08],
        [0.68, 0, 0, 0, 0.88, 0.88, 0.35],
        [0.84, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.06],
        [0.32, 0, 0, 0, 0.98],
        [0.5, 0, 0, 0, 1.08],
        [0.68, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [10, 14],
      run: [
        [0],
        [0.14, 0, 0, 4, 0.97],
        [0.32, 0, 0, -6, 1.01],
        [0.5, 0, 0, 3, 0.97],
        [0.68, 0, 0, -7, 1.02],
        [0.84, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { SunMoon as SunMoonIcon };
