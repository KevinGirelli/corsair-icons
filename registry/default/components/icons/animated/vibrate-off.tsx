"use client";
// Generated from icons/motion/vibrate-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VibrateOff as VibrateOffStatic } from "@/registry/default/components/icons/vibrate-off";

export const VibrateOff = /* @__PURE__ */ createAnimatedIcon(VibrateOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.07, 0.8, 0.8],
        [0.15, -0.8, -0.8],
        [0.23, 0.8, 0.8],
        [0.31, -0.8, -0.8],
        [0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.2, -1.6, -1.6],
        [0.32, -1.6, -1.6],
        [0.44, 1.4, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0, 1],
      origin: "center",
      run: [
        [0],
        [0.08, 0, -1],
        [0.16, 0, 1],
        [0.24, 0, -1],
        [0.32, 0, 1],
        [0.44],
        [0.58, 0, 0, 0, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { VibrateOff as VibrateOffIcon };
