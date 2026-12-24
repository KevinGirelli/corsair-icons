"use client";
// Generated from icons/motion/signal-zero.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SignalZero as SignalZeroStatic } from "@/registry/default/components/icons/signal-zero";

export const SignalZero = /* @__PURE__ */ createAnimatedIcon(SignalZeroStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 21],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.25, 0.75],
        [0.26, 0, -4.5],
        [0.42, 0, 0, 0, 1.27, 0.78],
        [0.56, 0, -2],
        [0.7, 0, 0, 0, 1.25, 0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { SignalZero as SignalZeroIcon };
