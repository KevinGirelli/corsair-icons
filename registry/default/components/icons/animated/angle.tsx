"use client";
// Generated from icons/motion/angle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Angle as AngleStatic } from "@/registry/default/components/icons/angle";

export const Angle = /* @__PURE__ */ createAnimatedIcon(AngleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [3, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.78],
        [0.28, 0, 0, 0, 1.12],
        [0.42, 0, 0, 0, 0.72],
        [0.56, 0, 0, 0, 1.15],
        [0.75, 0, 0, 0, 0.85],
        [0.9, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -4],
        [0.75, 0, 0, 7],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Angle as AngleIcon };
