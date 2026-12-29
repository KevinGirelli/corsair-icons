"use client";
// Generated from icons/motion/ferris-wheel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FerrisWheel as FerrisWheelStatic } from "@/registry/default/components/icons/ferris-wheel";

export const FerrisWheel = /* @__PURE__ */ createAnimatedIcon(FerrisWheelStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 6],
        [0.21, 0, 0, 4.5],
        [0.33, 0, 0, 11],
        [0.46, 0, 0, 9.5],
        [0.58, 0, 0, 11],
        [0.74, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.46],
        [0.57, 0, 0, -6],
        [0.68, 0, 0, 5],
        [0.8, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [6, 7],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 1],
        [0.34, 0, 0, 0, 1.03, 1],
        [0.47],
        [0.58, 0, 0, 0, 0.92, 1],
        [0.78, 0, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FerrisWheel as FerrisWheelIcon };
