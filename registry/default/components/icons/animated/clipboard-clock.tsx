"use client";
// Generated from icons/motion/clipboard-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClipboardClock as ClipboardClockStatic } from "@/registry/default/components/icons/clipboard-clock";

export const ClipboardClock = /* @__PURE__ */ createAnimatedIcon(ClipboardClockStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 16.2],
      run: [
        [0],
        [0.1, 0, 0, -45],
        [0.24, 0, 0, -45],
        [0.34, 0, 0, -90],
        [0.5, 0, 0, -90],
        [0.72, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 6],
      run: [
        [0],
        [0.62],
        [0.76, 0, -1, -4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ClipboardClock as ClipboardClockIcon };
