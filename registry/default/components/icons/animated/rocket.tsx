"use client";
// Generated from icons/motion/rocket.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rocket as RocketStatic } from "@/registry/default/components/icons/rocket";

export const Rocket = /* @__PURE__ */ createAnimatedIcon(RocketStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [11, 13],
      run: [
        [0],
        [0.09, 0.4, -0.4, 1],
        [0.18, -0.2, 0.2],
        [0.28, 0.5, -0.5, -1],
        [0.46, -0.8, 0.8, 0, 0.98],
        [0.62, 1.8, -1.8, 3],
        [0.8, -0.3, 0.3, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [7, 16.5],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.1],
        [0.17, 0, 0, 0, 0.9],
        [0.27, 0, 0, 0, 1.1],
        [0.38, 0, 0, 0, 0.9],
        [0.47, 0, 0, 0, 0.9],
        [0.62, -1.2, 1.2, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Rocket as RocketIcon };
