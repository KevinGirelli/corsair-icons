"use client";
// Generated from icons/motion/signal-low.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SignalLow as SignalLowStatic } from "@/registry/default/components/icons/signal-low";

export const SignalLow = /* @__PURE__ */ createAnimatedIcon(SignalLowStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 20],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.2],
        [0.3, 0, 0, 0, 1, 0.7],
        [0.42, 0, 0, 0, 1, 0.5],
        [0.58, 0, 0, 0, 1, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [2, 21],
      run: [
        [0],
        [0.16, 0, -1.4],
        [0.26, 0, 0, 0, 1.25, 0.75],
        [0.4, 0, -1.4],
        [0.52, 0, 0, 0, 1.25, 0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { SignalLow as SignalLowIcon };
