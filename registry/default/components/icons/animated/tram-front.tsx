"use client";
// Generated from icons/motion/tram-front.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TramFront as TramFrontStatic } from "@/registry/default/components/icons/tram-front";

export const TramFront = /* @__PURE__ */ createAnimatedIcon(TramFrontStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, -6],
        [0.28, 0, 0, -4.5],
        [0.45, 0, 0, 7],
        [0.58, 0, 0, 5.5],
        [0.72, 0, 0, -2.5],
        [0.86, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [5, 6],
      origin: [12, 15],
      run: [
        [0],
        [0.13, -0.5],
        [0.3, -0.5, 0.5],
        [0.43, 0.5],
        [0.6, 0, -0.5, 0, 1.08],
        [0.74, -0.4],
        [0.87, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [3],
      origin: [8, 19],
      run: [
        [0],
        [0.15, 0, 0, 8],
        [0.3, 0, 0, 5],
        [0.45, 0, 0, -6],
        [0.6, 0, 0, -3],
        [0.74, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [16, 19],
      run: [
        [0],
        [0.15, 0, 0, 6],
        [0.3, 0, 0, 3],
        [0.45, 0, 0, -8],
        [0.6, 0, 0, -5],
        [0.74, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { TramFront as TramFrontIcon };
