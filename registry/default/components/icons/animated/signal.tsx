"use client";
// Generated from icons/motion/signal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Signal as SignalStatic } from "@/registry/default/components/icons/signal";

export const Signal = /* @__PURE__ */ createAnimatedIcon(SignalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.1606, 0, 0, 0, 1, 0.22],
        [0.3504, 0, 0, 0, 1, 1.12],
        [0.73],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.09],
        [0.2506, 0, 0, 0, 1, 0.22],
        [0.4404, 0, 0, 0, 1, 1.12],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 20],
      run: [
        [0],
        [0.18],
        [0.3406, 0, 0, 0, 1, 0.22],
        [0.5304, 0, 0, 0, 1, 1.12],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 20],
      run: [
        [0],
        [0.27],
        [0.4306, 0, 0, 0, 1, 0.22],
        [0.6204, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Signal as SignalIcon };
