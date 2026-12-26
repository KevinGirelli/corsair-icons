"use client";
// Generated from icons/motion/hourglass.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hourglass as HourglassStatic } from "@/registry/default/components/icons/hourglass";

export const Hourglass = /* @__PURE__ */ createAnimatedIcon(HourglassStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0, 0, 0, -180],
        [0.14, 0, 0, -194],
        [0.24, 0, 0, -194],
        [0.46, 0, 0, 20],
        [0.58, 0, 0, -12],
        [0.7, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.4],
        [0.5, 0, 0, 0, 1.14, 1],
        [0.62, 0, 0, 0, 0.9, 1],
        [0.74, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Hourglass as HourglassIcon };
