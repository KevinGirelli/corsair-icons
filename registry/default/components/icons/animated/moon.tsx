"use client";
// Generated from icons/motion/moon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Moon as MoonStatic } from "@/registry/default/components/icons/moon";

export const Moon = /* @__PURE__ */ createAnimatedIcon(MoonStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -16],
        [0.32, 0, 0, 13],
        [0.49, 0, 0, -10],
        [0.65, 0, 0, 8],
        [0.81, 0, 0, -4, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.15, -0.6],
        [0.32, 0.6],
        [0.49, -0.5, 0.2],
        [0.65, 0.4, 0.3],
        [0.81, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Moon as MoonIcon };
