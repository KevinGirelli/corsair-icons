"use client";
// Generated from icons/motion/sailboat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sailboat as SailboatStatic } from "@/registry/default/components/icons/sailboat";

export const Sailboat = /* @__PURE__ */ createAnimatedIcon(SailboatStatic, {
  duration: 1600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3200,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.14, 0, -2.4, -4.5],
        [0.34, 0, -2, 4.5],
        [0.54, 0, -2.5, -3.5],
        [0.74, 0, -1.7, 2],
        [1],
      ],
    },
    {
      parts: [2],
      origin: [10, 13],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.92, 1],
        [0.42, 0, 0, 0, 1.08, 1.02],
        [0.62, 0, 0, 0, 0.95, 1],
        [0.82, 0, 0, 0, 1.02, 1],
        [1],
      ],
    },
    {
      parts: [3],
      run: [
        [0, 2.6, 0, 0, 1, 1, 0],
        [0.05, 2.6, 0, 0, 1, 1, 0],
        [0.1922, 1.7],
        [0.6504, -1.4],
        [0.84, -2.6, 0, 0, 1, 1, 0],
        [1, -2.6, 0, 0, 1, 1, 0],
      ],
      easing: ["linear"],
    },
  ],
  tone: [1, 2],
  add: [
    [
      "path",
      { d: "M3.75 23.6q2.75 1.3 5.5 0t5.5 0 5.5 0", opacity: "0" },
    ],
  ],
  apart: 1,
});
export { Sailboat as SailboatIcon };
