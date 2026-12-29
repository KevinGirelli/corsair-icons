"use client";
// Generated from icons/motion/spade.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Spade as SpadeStatic } from "@/registry/default/components/icons/spade";

export const Spade = /* @__PURE__ */ createAnimatedIcon(SpadeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.95, 1.07],
        [0.23, 0, 0, 0, 1.07, 0.91],
        [0.36],
        [0.5, 0, 0, 0, 0.94, 1.09],
        [0.62, 0, 0, 0, 1.07, 0.9],
        [0.82, 0, 0, 0, 0.97, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, -1.2],
        [0.23, 0, 0.6],
        [0.36],
        [0.5, 0, -1.6, 3],
        [0.62, 0, 0.8],
        [0.82, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Spade as SpadeIcon };
