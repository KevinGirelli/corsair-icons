"use client";
// Generated from icons/motion/shield-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldOff as ShieldOffStatic } from "@/registry/default/components/icons/shield-off";

export const ShieldOff = /* @__PURE__ */ createAnimatedIcon(ShieldOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.07, 0.7],
        [0.14, -0.8],
        [0.21, 0.9],
        [0.28, -1],
        [0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32],
        [0.44, -1.2, 1.2],
        [0.62, -1.2, 1.2],
        [0.72, 0.5, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.32],
        [0.44, 1.2, -1.2],
        [0.62, 1.2, -1.2],
        [0.72, -0.5, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { ShieldOff as ShieldOffIcon };
