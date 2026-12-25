"use client";
// Generated from icons/motion/play-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlayOff as PlayOffStatic } from "@/registry/default/components/icons/play-off";

export const PlayOff = /* @__PURE__ */ createAnimatedIcon(PlayOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.2, 0, 0, 0, 0.15, 0.15, 0],
        [0.22, 0, 0, 0, 0.2],
        [0.4],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.18, 2],
        [0.34, 1.8],
        [0.5, -1.2],
        [0.7, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PlayOff as PlayOffIcon };
