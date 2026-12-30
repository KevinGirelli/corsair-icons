"use client";
// Generated from icons/motion/droplets.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Droplets as DropletsStatic } from "@/registry/default/components/icons/droplets";

export const Droplets = /* @__PURE__ */ createAnimatedIcon(DropletsStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 5.3],
      run: [
        [0],
        [0.12, 0, 0.8],
        [0.26, 0, 0.4],
        [0.41, 0, 1.3, 0, 0.98, 1.01],
        [0.57, 0, 1.1],
        [0.73, 0, 2, 0, 0.98, 1.01],
        [0.86, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [14, 3],
      run: [
        [0],
        [0.12, 0, 0.2],
        [0.26, 0, 0.9, 0, 0.99, 1.01],
        [0.41, 0, 0.8],
        [0.57, 0, 1.6, 0, 0.99, 1.01],
        [0.73, 0, 1.5],
        [0.86, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Droplets as DropletsIcon };
