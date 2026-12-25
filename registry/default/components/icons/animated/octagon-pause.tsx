"use client";
// Generated from icons/motion/octagon-pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { OctagonPause as OctagonPauseStatic } from "@/registry/default/components/icons/octagon-pause";

export const OctagonPause = /* @__PURE__ */ createAnimatedIcon(OctagonPauseStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0, 0, 0, -45],
        [0.14, 0, 0, -53],
        [0.46, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 15],
      run: [
        [0],
        [0.36],
        [0.5, 0, 0, 0, 1, 0.78],
        [0.68, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { OctagonPause as OctagonPauseIcon };
