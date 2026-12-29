"use client";
// Generated from icons/motion/person-standing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PersonStanding as PersonStandingStatic } from "@/registry/default/components/icons/person-standing";

export const PersonStanding = /* @__PURE__ */ createAnimatedIcon(PersonStandingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.27, 0, 0, -3],
        [0.41, 0, 0, 3],
        [0.55, 0, 0, 0, 1.05, 0.9],
        [0.69, 0, 0, 0, 0.96, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 14],
      run: [
        [0],
        [0.13, 0.314, 0.008, 10],
        [0.27, -0.314, 0.008, -10],
        [0.41, 0.314, 0.008, 10],
        [0.55, 0, 0.6, 0, 1.05, 0.9],
        [0.69, 0, -0.48, 0, 0.96, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 10],
      run: [
        [0],
        [0.13, 1.009, 0.069, -2],
        [0.27, -1.009, 0.069, 2],
        [0.41, 1.009, 0.069, -2],
        [0.55, 0, 1, 0, 1.05, 0.9],
        [0.69, 0, -0.8, 0, 0.96, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.13, 1.357, 0.081, 4],
        [0.27, -1.357, 0.081, -4],
        [0.41, 1.357, 0.081, 4],
        [0.55, 0, 1.5, 0, 1.05, 0.9],
        [0.69, 0, -1.2, 0, 0.96, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { PersonStanding as PersonStandingIcon };
