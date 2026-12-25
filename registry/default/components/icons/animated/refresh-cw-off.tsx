"use client";
// Generated from icons/motion/refresh-cw-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RefreshCwOff as RefreshCwOffStatic } from "@/registry/default/components/icons/refresh-cw-off";

export const RefreshCwOff = /* @__PURE__ */ createAnimatedIcon(RefreshCwOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.17, 0, 0, 5],
        [0.4, 0, 0, 18],
        [0.5, 0, 0, 16],
        [0.64, 0, 0, -13],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.17],
        [0.4, 0, 0, 14],
        [0.5, 0, 0, 15],
        [0.64, 0, 0, -13],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { RefreshCwOff as RefreshCwOffIcon };
