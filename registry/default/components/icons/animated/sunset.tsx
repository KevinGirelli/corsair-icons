"use client";
// Generated from icons/motion/sunset.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sunset as SunsetStatic } from "@/registry/default/components/icons/sunset";

export const Sunset = /* @__PURE__ */ createAnimatedIcon(SunsetStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [7],
      origin: [12, 18],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.98, 0.9],
        [0.33, 0, 0, 0, 0.96, 0.85],
        [0.5, 0, 0, 0, 0.9, 0.76],
        [0.63, 0, 0, 0, 0.9, 0.76],
        [0.8, 0, 0, 0, 1.03, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 6],
      origin: [12, 6],
      run: [
        [0],
        [0.16, 0, 0.8],
        [0.33, 0, 0.2],
        [0.5, 0, 1.6],
        [0.63, 0, 1.2],
        [0.8, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [12, 18],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.97],
        [0.33, 0, 0, 0, 0.96, 0.96, 0.6],
        [0.5, 0, 0, 0, 0.9, 0.9, 0.35],
        [0.63, 0, 0, 0, 0.92, 0.92, 0.4],
        [0.8, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.5],
        [0.63, 0, 1],
        [0.8, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Sunset as SunsetIcon };
