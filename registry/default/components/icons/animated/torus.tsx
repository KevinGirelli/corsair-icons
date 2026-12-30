"use client";
// Generated from icons/motion/torus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Torus as TorusStatic } from "@/registry/default/components/icons/torus";

export const Torus = /* @__PURE__ */ createAnimatedIcon(TorusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.8],
        [0.26, 0, 0, 0, 1.2, 1],
        [0.39, 0, 0, 0, 0.75],
        [0.52, 0, 0, 0, 1.25, 1],
        [0.71, 0, 0, 0, 1.05, 1.25],
        [0.88, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12.5],
      run: [
        [0],
        [0.13, 0, 0, -6],
        [0.26, 0, 0, 5],
        [0.39, 0, 0, -8],
        [0.52, 0, 0, 7],
        [0.71, 0, 0, 0, 0.96, 1.04],
        [0.88, 0, 0, 0, 1.01, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12.5],
      run: [
        [0],
        [0.13, -0.8],
        [0.26, 0.8],
        [0.39, -1],
        [0.52, 1],
        [0.71, 0, -1],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Torus as TorusIcon };
