"use client";
// Generated from icons/motion/university.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { University as UniversityStatic } from "@/registry/default/components/icons/university";

export const University = /* @__PURE__ */ createAnimatedIcon(UniversityStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      origin: [6, 14],
      run: [
        [0],
        [0.14, 0, 0.7],
        [0.26, 0, 1.5],
        [0.48, 0, 1.6],
        [0.6, 0, -1.3],
        [0.71, 0, 0.3],
        [0.82, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [18, 14],
      run: [
        [0],
        [0.18],
        [0.31, 0, 0.7],
        [0.43, 0, 1.5],
        [0.51, 0, 1.6],
        [0.63, 0, -1.3],
        [0.77, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [6],
      origin: [12, 10],
      run: [
        [0],
        [0.26, -0.6],
        [0.43, 0.6],
        [0.5, 0, 0, 0, 0.92],
        [0.62, 0, 0, 0, 1.13],
        [0.8, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.26, 0, 0, -1],
        [0.44, 0, 0, 1.2],
        [0.52, 0, 0, 0, 1.01, 0.98],
        [0.64, 0, -1.1],
        [0.8, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { University as UniversityIcon };
