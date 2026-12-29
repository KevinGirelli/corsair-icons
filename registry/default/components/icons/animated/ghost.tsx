"use client";
// Generated from icons/motion/ghost.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ghost as GhostStatic } from "@/registry/default/components/icons/ghost";

export const Ghost = /* @__PURE__ */ createAnimatedIcon(GhostStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.03, 0.95],
        [0.25, 0, 0, 0, 0.99, 1.01],
        [0.39, 0, 0, 0, 1.04, 0.93],
        [0.52, 0, 0, 0, 0.99, 1.01],
        [0.66, 0, 0, 0, 1.05, 0.92],
        [0.84, 0, 0, 0, 0.97, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 2],
      origin: [12, 10.5],
      run: [
        [0],
        [0.13, 0, -0.1, 0, 1, 1.1],
        [0.25, -0.7],
        [0.39, 0, 0, 0, 1, 1.12],
        [0.52, 0.8],
        [0.66, 0, 0.2, 0, 1.12],
        [0.84, 0, 0.6, 0, 1, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.6],
        [0.25, 0, 0.4, -2],
        [0.39, 0, -0.9],
        [0.52, 0, 0.5, 2],
        [0.66, 0, -1.3],
        [0.84, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Ghost as GhostIcon };
