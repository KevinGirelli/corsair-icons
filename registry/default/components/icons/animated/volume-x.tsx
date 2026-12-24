"use client";
// Generated from icons/motion/volume-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VolumeX as VolumeXStatic } from "@/registry/default/components/icons/volume-x";

export const VolumeX = /* @__PURE__ */ createAnimatedIcon(VolumeXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 12],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.09],
        [0.36, -0.8, 0, 0, 0.97],
        [0.44, -0.4],
        [0.56, -1.4, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [16.5, 14.5],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.15, 0.15, 0],
        [0.26, 0, 0, 0, 0.2],
        [0.36],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [16.5, 9.5],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.4, 0, 0, 0, 0.15, 0.15, 0],
        [0.42, 0, 0, 0, 0.2],
        [0.54, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  tone: [0],
});
export { VolumeX as VolumeXIcon };
