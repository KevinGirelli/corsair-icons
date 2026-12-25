"use client";
// Generated from icons/motion/circle-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePlay as CirclePlayStatic } from "@/registry/default/components/icons/circle-play";

export const CirclePlay = /* @__PURE__ */ createAnimatedIcon(CirclePlayStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.18, -1.4, 0, 0, 0.94, 1.04],
        [0.4, 2],
        [0.54, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.46, 1.4],
        [0.7, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CirclePlay as CirclePlayIcon };
