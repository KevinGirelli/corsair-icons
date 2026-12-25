"use client";
// Generated from icons/motion/circle-stop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleStop as CircleStopStatic } from "@/registry/default/components/icons/circle-stop";

export const CircleStop = /* @__PURE__ */ createAnimatedIcon(CircleStopStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, -2.4],
        [0.4, 0, 1, 0, 1.08, 0.88],
        [0.58, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.36],
        [0.5, 0, 1.4],
        [0.72, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CircleStop as CircleStopIcon };
