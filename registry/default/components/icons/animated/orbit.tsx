"use client";
// Generated from icons/motion/orbit.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Orbit as OrbitStatic } from "@/registry/default/components/icons/orbit";

export const Orbit = /* @__PURE__ */ createAnimatedIcon(OrbitStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, -22],
        [0.3, 0, 0, 8],
        [0.46, 0, 0, -38],
        [0.6, 0, 0, -36],
        [0.78, 0, 0, 58],
        [0.9, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.06],
        [0.3, 0, 0, 0, 0.94],
        [0.46, 0, 0, 0, 1.08],
        [0.6, 0, 0, 0, 0.9],
        [0.78, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Orbit as OrbitIcon };
