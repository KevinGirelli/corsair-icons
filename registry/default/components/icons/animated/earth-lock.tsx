"use client";
// Generated from icons/motion/earth-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EarthLock as EarthLockStatic } from "@/registry/default/components/icons/earth-lock";

export const EarthLock = /* @__PURE__ */ createAnimatedIcon(EarthLockStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [21, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.96, 0.96, 0.35],
        [0.46, 0, 0, 0, 0.95, 0.95, 0.35],
        [0.64, 0, 0, 0, 1.02],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [3, 14],
      run: [
        [0],
        [0.12],
        [0.26, 0, 0, 0, 1, 1, 0.35],
        [0.48, 0, 0, 0, 1, 1, 0.35],
        [0.66],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [18, 6],
      run: [
        [0],
        [0.34, 0, -0.2],
        [0.44, 0, 0.4],
        [0.54, 0, -0.3, 0, 1.08, 1],
        [0.64, 0, 0.3],
        [0.78, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [18, 6],
      run: [
        [0],
        [0.34, 0, -1.15],
        [0.44, 0, 0.4],
        [0.54, 0, -0.3],
        [0.64, 0, 0.3],
        [0.78, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.27, 0, 0, -2],
        [0.44, 0, 0, 2],
        [0.64, 0, 0, -6],
        [0.82, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { EarthLock as EarthLockIcon };
