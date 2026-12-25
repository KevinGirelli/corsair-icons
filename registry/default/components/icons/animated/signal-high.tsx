"use client";
// Generated from icons/motion/signal-high.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SignalHigh as SignalHighStatic } from "@/registry/default/components/icons/signal-high";

export const SignalHigh = /* @__PURE__ */ createAnimatedIcon(SignalHighStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 20],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.3],
        [0.52, 0, 0, 0, 1, 0.3],
        [0.7, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.12],
        [0.26, 0, 0, 0, 1, 0.3],
        [0.42, 0, 0, 0, 1, 0.3],
        [0.6, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, 0, 1, 0.3],
        [0.36, 0, 0, 0, 1, 0.3],
        [0.5, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SignalHigh as SignalHighIcon };
