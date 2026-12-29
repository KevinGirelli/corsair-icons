"use client";
// Generated from icons/motion/bus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bus as BusStatic } from "@/registry/default/components/icons/bus";

export const Bus = /* @__PURE__ */ createAnimatedIcon(BusStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [11, 20],
      run: [
        [0],
        [0.11, 1.5, 0, -1.5],
        [0.25, 0.6, 0, 2],
        [0.39, 2.2, 0, -2],
        [0.54, 0.8, 0, 3],
        [0.7, 1.2, 0, -1],
        [0.85, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.28, 0, 0, 7],
        [0.42, 0, 0, -8],
        [0.57, 0, 0, 8],
        [0.72, 0, 0, -4],
        [0.86, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [15, 12],
      run: [
        [0],
        [0.17, 0, 0, -7],
        [0.31, 0, 0, 8],
        [0.45, 0, 0, -8],
        [0.59, 0, 0, 8],
        [0.75, 0, 0, -5],
        [0.88, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Bus as BusIcon };
