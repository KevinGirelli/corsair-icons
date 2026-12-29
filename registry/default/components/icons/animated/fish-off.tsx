"use client";
// Generated from icons/motion/fish-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FishOff as FishOffStatic } from "@/registry/default/components/icons/fish-off";

export const FishOff = /* @__PURE__ */ createAnimatedIcon(FishOffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.97],
        [0.24, 0, 0, 0, 1.01],
        [0.37, 0, 0, 0, 0.95],
        [0.5, 0, 0, 0, 1.01],
        [0.64, 0, 0, 0, 0.9],
        [0.82, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24, 0, 0, 2],
        [0.37, 0, 0, -5],
        [0.5, 0, 0, 3],
        [0.64, -0.5, 0, 1],
        [0.82, 0.8, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { FishOff as FishOffIcon };
