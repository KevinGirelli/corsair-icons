"use client";
// Generated from icons/motion/projector.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Projector as ProjectorStatic } from "@/registry/default/components/icons/projector";

export const Projector = /* @__PURE__ */ createAnimatedIcon(ProjectorStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 7],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.3],
        [0.2],
        [0.36, 0, 0, 0, 0.3],
        [0.48],
        [0.62, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 6],
      run: [
        [0],
        [0.06],
        [0.16, 0, 0, 0, 0.3],
        [0.28],
        [0.42, 0, 0, 0, 0.3],
        [0.54],
        [0.66, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [13, 7],
      run: [
        [0],
        [0.12],
        [0.22, 0, 0, 0, 0.3],
        [0.34],
        [0.48, 0, 0, 0, 0.3],
        [0.6],
        [0.7, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.08, 0, -1],
        [0.16],
        [0.24, 0, -1],
        [0.32],
        [0.4, 0, -1],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Projector as ProjectorIcon };
