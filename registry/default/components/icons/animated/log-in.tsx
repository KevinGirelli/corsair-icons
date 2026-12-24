"use client";
// Generated from icons/motion/log-in.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LogIn as LogInStatic } from "@/registry/default/components/icons/log-in";

export const LogIn = /* @__PURE__ */ createAnimatedIcon(LogInStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.22, -1.4, 0, 0, 0.817, 1],
        [0.46, 4.4, 0, 0, 0.883, 1],
        [0.56, 4, 0, 0, 0.883, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [15, 12],
      run: [
        [0],
        [0.22, -3.6, 0, 0, 1, 1.08],
        [0.46, 3, 0, 0, 1, 0.88],
        [0.56, 2.6, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [21, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.82, 1],
        [0.44, 0, 0, 0, 0.82, 1],
        [0.58, 0.5, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { LogIn as LogInIcon };
