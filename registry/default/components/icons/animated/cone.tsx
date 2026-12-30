"use client";
// Generated from icons/motion/cone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cone as ConeStatic } from "@/registry/default/components/icons/cone";

export const Cone = /* @__PURE__ */ createAnimatedIcon(ConeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.93],
        [0.28, 0, 0, 0, 1, 1.01],
        [0.42, 0, 0, 0, 1, 0.9],
        [0.56, 0, 0, 0, 1, 1.01],
        [0.75, 0, 0, 0, 1, 0.9],
        [0.9, 0, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.12],
        [0.28, 0, 0, 0, 1, 0.92],
        [0.42, 0, 0, 0, 1, 1.15],
        [0.56, 0, 0, 0, 1, 0.9],
        [0.75, 0, 0, 0, 1, 1.1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -4],
        [0.75, 0, 0.3, 7],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Cone as ConeIcon };
