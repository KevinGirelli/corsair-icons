"use client";
// Generated from icons/motion/podium.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Podium as PodiumStatic } from "@/registry/default/components/icons/podium";

export const Podium = /* @__PURE__ */ createAnimatedIcon(PodiumStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.11, 0, -1.5],
        [0.22, 0, 0.5, 0, 1, 0.92],
        [0.34, 0, -1.9],
        [0.45, 0, 0.5, 0, 1, 0.92],
        [0.58, 1.5, -0.3, 10],
        [0.7, 1.8, 0.2, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.11],
        [0.22, 0, 0, 0, 1, 0.95],
        [0.34],
        [0.45, 0, 0, 0, 1, 0.92],
        [0.58, 0, 0, 3],
        [0.7, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Podium as PodiumIcon };
