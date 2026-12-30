"use client";
// Generated from icons/motion/nut.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Nut as NutStatic } from "@/registry/default/components/icons/nut";

export const Nut = /* @__PURE__ */ createAnimatedIcon(NutStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12.5, 12.5],
      run: [
        [0],
        [0.12, 0, 0, -9],
        [0.24, 0, 0, 4],
        [0.37, 0, 0, -12],
        [0.49, 0, 0, 6],
        [0.65, 0, 0, 9],
        [0.83, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0.6],
        [0.24, 0, 0.2],
        [0.37, 0, 1, 0, 1.02, 0.97],
        [0.49, 0, 0.5, 0, 1.04, 0.94],
        [0.65, -0.8, 1],
        [0.83, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Nut as NutIcon };
