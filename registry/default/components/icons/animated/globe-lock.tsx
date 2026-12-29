"use client";
// Generated from icons/motion/globe-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlobeLock as GlobeLockStatic } from "@/registry/default/components/icons/globe-lock";

export const GlobeLock = /* @__PURE__ */ createAnimatedIcon(GlobeLockStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 11],
      run: [
        [0],
        [0.11, 0, 0.3],
        [0.22, 0, -0.3],
        [0.34, 0, 0.3],
        [0.46, 0, -0.3],
        [0.62, 0, 0.4, 0, 1.08, 1],
        [0.8, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 6],
      run: [
        [0],
        [0.11, 0, 0.3],
        [0.22, 0, -1],
        [0.34, 0, 0.3],
        [0.46, 0, -1.25],
        [0.62, 0, 0.4],
        [0.8, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.22, 0, 0, -2],
        [0.34, 0, 0, 1],
        [0.46, 0, 0, -3],
        [0.62, 0, 0, 6, 0.98],
        [0.8, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { GlobeLock as GlobeLockIcon };
