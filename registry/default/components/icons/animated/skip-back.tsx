"use client";
// Generated from icons/motion/skip-back.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SkipBack as SkipBackStatic } from "@/registry/default/components/icons/skip-back";

export const SkipBack = /* @__PURE__ */ createAnimatedIcon(SkipBackStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, 1.4],
        [0.36, -1.9],
        [0.52, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26],
        [0.4, -1.9],
        [0.56, 0.6],
        [0.7, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SkipBack as SkipBackIcon };
