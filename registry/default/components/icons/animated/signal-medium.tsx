"use client";
// Generated from icons/motion/signal-medium.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SignalMedium as SignalMediumStatic } from "@/registry/default/components/icons/signal-medium";

export const SignalMedium = /* @__PURE__ */ createAnimatedIcon(SignalMediumStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 20],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.4],
        [0.38, 0, 0, 0, 1, 1.5],
        [0.58, 0, 0, 0, 1, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.2],
        [0.38, 0, 0, 0, 1, 0.45],
        [0.58, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SignalMedium as SignalMediumIcon };
