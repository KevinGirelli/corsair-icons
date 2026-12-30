"use client";
// Generated from icons/motion/tornado.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tornado as TornadoStatic } from "@/registry/default/components/icons/tornado";

export const Tornado = /* @__PURE__ */ createAnimatedIcon(TornadoStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 4],
      run: [
        [0],
        [0.14, -0.8, 0, 0, 0.94, 1],
        [0.34, 0.8],
        [0.54, -1.1, 0, 0, 0.9, 1],
        [0.74, 1],
        [0.9, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.1, 0.6],
        [0.24, -1.1, 0, 0, 0.9, 1],
        [0.44, 1.2],
        [0.64, -1.5, 0, 0, 0.88, 1],
        [0.84, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [14, 12],
      run: [
        [0],
        [0.12, 1],
        [0.32, -1.4],
        [0.52, 1.6, 0, 0, 0.9, 1],
        [0.72, -1.8],
        [0.9, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [13, 16],
      run: [
        [0],
        [0.2, 1.5],
        [0.4, -1.7],
        [0.6, 2],
        [0.8, -1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [10, 20],
      run: [
        [0],
        [0.1, -0.9],
        [0.28, 2],
        [0.48, -2],
        [0.68, 2.6],
        [0.88, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Tornado as TornadoIcon };
