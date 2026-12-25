"use client";
// Generated from icons/motion/fast-forward.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FastForward as FastForwardStatic } from "@/registry/default/components/icons/fast-forward";

export const FastForward = /* @__PURE__ */ createAnimatedIcon(FastForwardStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, -1.6],
        [0.32, 1.2],
        [0.52, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.23],
        [0.37, 2.7],
        [0.58, 1.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FastForward as FastForwardIcon };
