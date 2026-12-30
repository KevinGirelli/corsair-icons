"use client";
// Generated from icons/motion/sun-medium.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SunMedium as SunMediumStatic } from "@/registry/default/components/icons/sun-medium";

export const SunMedium = /* @__PURE__ */ createAnimatedIcon(SunMediumStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 22],
        [0.28, 0, 0, 16],
        [0.42, 0, 0, 34],
        [0.56, 0, 0, 28],
        [0.74, 0, 0, 45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.92],
        [0.28, 0, 0, 0, 1.06],
        [0.42, 0, 0, 0, 0.9],
        [0.56, 0, 0, 0, 1.08],
        [0.74, 0, 0, 0, 1.12],
        [0.88, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { SunMedium as SunMediumIcon };
