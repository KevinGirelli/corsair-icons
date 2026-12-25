"use client";
// Generated from icons/motion/headphone-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeadphoneOff as HeadphoneOffStatic } from "@/registry/default/components/icons/headphone-off";

export const HeadphoneOff = /* @__PURE__ */ createAnimatedIcon(HeadphoneOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 1, 3, 4],
      run: [
        [0],
        [0.14, 0, -0.7],
        [0.36, 0, 1.6],
        [0.5, 0, -0.5],
        [0.62, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { HeadphoneOff as HeadphoneOffIcon };
