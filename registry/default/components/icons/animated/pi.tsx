"use client";
// Generated from icons/motion/pi.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pi as PiStatic } from "@/registry/default/components/icons/pi";

export const Pi = /* @__PURE__ */ createAnimatedIcon(PiStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 4],
      run: [
        [0],
        [0.13, 0, 0, 12],
        [0.26, 0, 0, -4],
        [0.39, 0, 0, 14],
        [0.52, 0, 0, -6],
        [0.7, 0, 0, 9],
        [0.87, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [18, 4],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.26, 0, 0, -13],
        [0.39, 0, 0, 5],
        [0.52, 0, 0, -15],
        [0.7, 0, 0, -9],
        [0.87, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, -0.5, -2],
        [0.26, 0, -0.5, 2],
        [0.39, 0, -0.8, -2],
        [0.52, 0, -0.8, 2],
        [0.7, 0, -1.4],
        [0.87, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Pi as PiIcon };
