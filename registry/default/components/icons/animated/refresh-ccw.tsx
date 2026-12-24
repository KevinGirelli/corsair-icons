"use client";
// Generated from icons/motion/refresh-ccw.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RefreshCcw as RefreshCcwStatic } from "@/registry/default/components/icons/refresh-ccw";

export const RefreshCcw = /* @__PURE__ */ createAnimatedIcon(RefreshCcwStatic, {
  duration: 800,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0, 0, 0, 180],
        [0.16, 0, 0, 196],
        [0.6, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, -6],
        [0.42, 0, 0, 9],
        [0.62, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.36],
    },
  ],
});
export { RefreshCcw as RefreshCcwIcon };
