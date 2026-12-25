"use client";
// Generated from icons/motion/volume-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VolumeOff as VolumeOffStatic } from "@/registry/default/components/icons/volume-off";

export const VolumeOff = /* @__PURE__ */ createAnimatedIcon(VolumeOffStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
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
        [0.38],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.14, -1.1],
        [0.28],
        [0.42, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [11, 12],
      run: [
        [0],
        [0.14, 1.2],
        [0.28, 1.2],
        [0.44, 0, 0, 0, 0.82, 0.82, 0.25],
        [0.6, 0, 0, 0, 0.82, 0.82, 0.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [11, 12],
      run: [
        [0],
        [0.18, 1.4],
        [0.26, 1.4],
        [0.4, 0, 0, 0, 0.86, 0.86, 0.25],
        [0.66, 0, 0, 0, 0.86, 0.86, 0.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { VolumeOff as VolumeOffIcon };
