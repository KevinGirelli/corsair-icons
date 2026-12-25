"use client";
// Generated from icons/motion/megaphone-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MegaphoneOff as MegaphoneOffStatic } from "@/registry/default/components/icons/megaphone-off";

export const MegaphoneOff = /* @__PURE__ */ createAnimatedIcon(MegaphoneOffStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 14],
      run: [
        [0],
        [0.16, 0, 0, -9],
        [0.32],
        [0.46, 0.9, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 3, 4],
      origin: [6, 14],
      run: [
        [0],
        [0.16, 0, 0, -9],
        [0.32],
        [0.46, -0.9, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.15, 0.15, 0],
        [0.26, 0, 0, 0, 0.2],
        [0.38],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
  ],
});
export { MegaphoneOff as MegaphoneOffIcon };
