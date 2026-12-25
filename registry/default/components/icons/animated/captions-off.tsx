"use client";
// Generated from icons/motion/captions-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CaptionsOff as CaptionsOffStatic } from "@/registry/default/components/icons/captions-off";

export const CaptionsOff = /* @__PURE__ */ createAnimatedIcon(CaptionsOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.32],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [4],
      origin: [7, 11],
      run: [
        [0],
        [0.18],
        [0.36, 0, 0, 0, 0.3, 1, 0.2],
        [0.6, 0, 0, 0, 0.3, 1, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [7, 15],
      run: [
        [0],
        [0.24],
        [0.42, 0, 0, 0, 0.3, 1, 0.2],
        [0.66, 0, 0, 0, 0.3, 1, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2],
        [0.38, 1.2, 0, 0, 1, 1, 0.2],
        [0.62, 1.2, 0, 0, 1, 1, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CaptionsOff as CaptionsOffIcon };
