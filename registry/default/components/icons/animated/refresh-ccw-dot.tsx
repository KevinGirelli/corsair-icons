"use client";
// Generated from icons/motion/refresh-ccw-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RefreshCcwDot as RefreshCcwDotStatic } from "@/registry/default/components/icons/refresh-ccw-dot";

export const RefreshCcwDot = /* @__PURE__ */ createAnimatedIcon(RefreshCcwDotStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.1, -0.8, 0.8],
        [0.28, 3.5, -3.5],
        [0.38, 3, -3],
        [0.6, -3.5, 3.5],
        [0.7, -3, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.32, 0, 0, -20],
        [0.44, 0, 0, -14],
        [0.64, 0, 0, -34],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { RefreshCcwDot as RefreshCcwDotIcon };
