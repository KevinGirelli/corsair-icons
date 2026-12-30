"use client";
// Generated from icons/motion/sunrise.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sunrise as SunriseStatic } from "@/registry/default/components/icons/sunrise";

export const Sunrise = /* @__PURE__ */ createAnimatedIcon(SunriseStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 6],
      origin: [12, 10],
      run: [
        [0],
        [0.13, 0, -0.6],
        [0.27, 0, 0.3],
        [0.41, 0, -1],
        [0.56, 0, 0.5],
        [0.75, 0, -2],
        [0.9, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [7],
      origin: [12, 18],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.05],
        [0.27, 0, 0, 0, 1, 0.96],
        [0.41, 0, 0, 0, 1, 1.08],
        [0.56, 0, 0, 0, 1, 0.94],
        [0.75, 0, 0, 0, 1.02, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [12, 18],
      run: [
        [0],
        [0.27, 0, 0, 0, 0.95, 0.95, 0.4],
        [0.41, 0, 0, 0, 1.02],
        [0.56, 0, 0, 0, 0.92, 0.92, 0.35],
        [0.75, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Sunrise as SunriseIcon };
