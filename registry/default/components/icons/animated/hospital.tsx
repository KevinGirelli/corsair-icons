"use client";
// Generated from icons/motion/hospital.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hospital as HospitalStatic } from "@/registry/default/components/icons/hospital";

export const Hospital = /* @__PURE__ */ createAnimatedIcon(HospitalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0.4, -14],
        [0.24, 0, 0, -4],
        [0.37, 0, 0.6, 16],
        [0.49, 0, 0.7, 18],
        [0.62, 0, -0.5, -20, 1.15],
        [0.8, 0, 0, 8, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 21],
      run: [
        [0],
        [0.5],
        [0.62, 0, 0, 0, 1, 1.09],
        [0.8, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.51],
        [0.64, 0, 0, 0, 1, 1.15],
        [0.82, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.15, 0, 0, -1],
        [0.38, 0, 0, 1.5],
        [0.5, 0, 0, 1.5],
        [0.64, 0, -1, -3],
        [0.82, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Hospital as HospitalIcon };
