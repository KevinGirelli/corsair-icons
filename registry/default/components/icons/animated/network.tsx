"use client";
// Generated from icons/motion/network.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Network as NetworkStatic } from "@/registry/default/components/icons/network";

export const Network = /* @__PURE__ */ createAnimatedIcon(NetworkStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -0.349, -0.015, 5],
        [0.27, 0.349, -0.015, -5],
        [0.41, -0.487, -0.03, 7],
        [0.52, -0.557, -0.039, 8],
        [0.66, 0.487, -0.03, -7],
        [0.8, -0.209, -0.005, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [5, 16],
      run: [
        [0],
        [0.13, -0.682, -0.515, -7],
        [0.27, 0.735, 0.705, 7],
        [0.41, -0.933, -0.829, -2],
        [0.52, -1.059, -0.955, -2],
        [0.66, 1.05, 0.981, 10],
        [0.8, -0.413, -0.308, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [19, 16],
      run: [
        [0],
        [0.13, -0.735, 0.705, -7],
        [0.27, 0.682, -0.515, 7],
        [0.41, -1.027, 0.793, 10],
        [0.52, -1.185, 0.919, 13],
        [0.66, 0.946, -0.725, 10],
        [0.8, -0.432, 0.425, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Network as NetworkIcon };
