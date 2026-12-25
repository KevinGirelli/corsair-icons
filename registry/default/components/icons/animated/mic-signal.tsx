"use client";
// Generated from icons/motion/mic-signal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MicSignal as MicSignalStatic } from "@/registry/default/components/icons/mic-signal";

export const MicSignal = /* @__PURE__ */ createAnimatedIcon(MicSignalStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [6],
      origin: [12, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.1, 0.9],
        [0.22, 0, 0, 0, 0.94, 1.07],
        [0.34, 0, 0, 0, 1.07, 0.92],
        [0.48, 0, 0, 0, 0.96, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1, 4],
      origin: [12, 11],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.76, 0.76, 0],
        [0.36, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 11],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.92, 0.92, 0],
        [0.54, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MicSignal as MicSignalIcon };
