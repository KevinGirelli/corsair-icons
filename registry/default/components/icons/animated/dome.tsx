"use client";
// Generated from icons/motion/dome.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dome as DomeStatic } from "@/registry/default/components/icons/dome";

export const Dome = /* @__PURE__ */ createAnimatedIcon(DomeStatic, {
  duration: 575,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1725,
  rests: true,
  tracks: [
    {
      parts: [1, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.9],
        [0.28, 0, 0, 0, 1, 1.03],
        [0.42, 0, 0, 0, 1, 0.86],
        [0.56, 0, 0, 0, 1, 1.04],
        [0.75, 0, 0, 0, 1, 1.08],
        [0.9, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.05],
        [0.28, 0, 0, 0, 0.98, 0.82],
        [0.42],
        [0.56, 0, 0, 0, 0.93, 0.78],
        [0.75, 0, 0, 0, 1, 1.04],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 1.5],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 2],
        [0.56, 0, 0, -4],
        [0.75, 0, 0, 6, 1.03],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Dome as DomeIcon };
