"use client";
// Generated from icons/motion/volleyball.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Volleyball as VolleyballStatic } from "@/registry/default/components/icons/volleyball";

export const Volleyball = /* @__PURE__ */ createAnimatedIcon(VolleyballStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.06, 0.91],
        [0.24, 0, 0, 25, 0.95, 1],
        [0.38, 0, 0, 45, 1.06, 0.91],
        [0.54, 0, 0, 80, 0.95, 1],
        [0.72, 0, 0, 110, 1.06, 0.89],
        [0.87, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 1.2],
        [0.24, 0, -1.6],
        [0.38, 0, 1.2],
        [0.54, 0, -2],
        [0.72, 0, 1.6],
        [0.87, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Volleyball as VolleyballIcon };
