"use client";
// Generated from icons/motion/life-buoy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LifeBuoy as LifeBuoyStatic } from "@/registry/default/components/icons/life-buoy";

export const LifeBuoy = /* @__PURE__ */ createAnimatedIcon(LifeBuoyStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.14, 0, -1.6, -100],
        [0.38, 0, 1.4, 12],
        [0.56, 0, -0.9, -8],
        [0.74, 0, 0.5, 5],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [6],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.36, 0, 0, 0, 1, 1, 0],
        [0.37],
        [0.52, -1.4, -4.4],
        [0.68, -1.8, 0.4, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [7],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.36, 0, 0, 0, 1, 1, 0],
        [0.37],
        [0.52, 1.4, -4.4],
        [0.68, 1.8, 0.4, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M2.6 21.4h.01", opacity: "0" },
    ],
    [
      "path",
      { d: "M21.4 21.4h.01", opacity: "0" },
    ],
  ],
  apart: 2,
});
export { LifeBuoy as LifeBuoyIcon };
