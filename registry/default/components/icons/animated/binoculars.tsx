"use client";
// Generated from icons/motion/binoculars.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Binoculars as BinocularsStatic } from "@/registry/default/components/icons/binoculars";

export const Binoculars = /* @__PURE__ */ createAnimatedIcon(BinocularsStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 7],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.89],
        [0.27, 0, 0, 0, 1, 1.1],
        [0.42, 0, 0, 0, 1, 0.89],
        [0.56, 0, 0, 0, 1, 1.1],
        [0.88, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [7, 7],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.1],
        [0.27, 0, 0, 0, 1, 0.89],
        [0.42, 0, 0, 0, 1, 1.1],
        [0.56, 0, 0, 0, 1, 0.89],
        [0.88, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.27, 0, -0.4],
        [0.56, 0, -1.2, -2],
        [0.74, 0, 0.6, 5],
        [0.88, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Binoculars as BinocularsIcon };
