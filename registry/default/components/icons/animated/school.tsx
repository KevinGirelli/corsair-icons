"use client";
// Generated from icons/motion/school.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { School as SchoolStatic } from "@/registry/default/components/icons/school";

export const School = /* @__PURE__ */ createAnimatedIcon(SchoolStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 9],
      run: [
        [0],
        [0.1, -0.4],
        [0.18, 0.4],
        [0.26, -0.6],
        [0.34, 0.6],
        [0.45, 0, 0, 0, 0.86],
        [0.6, 0, -0.8, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 6],
      run: [
        [0],
        [0.24, 0, 0.2],
        [0.44, 0, 0.4],
        [0.6, 0, -0.5, 0, 1.02, 1.08],
        [0.78, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.3, 0, 0, 0, 1, 0.96],
        [0.45, 0, 0, 0, 1, 0.86],
        [0.61, 0, 0, 0, 1, 1.15],
        [0.79, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.44, 0, 0, 0, 1.02, 0.95],
        [0.6, 0, -1, 0, 0.99, 1.02],
        [0.78, 0, 0, 0, 1.01, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { School as SchoolIcon };
