"use client";
// Generated from icons/motion/atom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Atom as AtomStatic } from "@/registry/default/components/icons/atom";

export const Atom = /* @__PURE__ */ createAnimatedIcon(AtomStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -8, 1.02, 0.98],
        [0.28, 0, 0, 5],
        [0.43, 0, 0, -11],
        [0.57, 0, 0, 7],
        [0.75, 0, 0, -15, 0.96],
        [0.89, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.28, 0, 0, -8],
        [0.43, 0, 0, 9],
        [0.57, 0, 0, -10],
        [0.75, 0, 0, 14, 0.96],
        [0.89, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.85],
        [0.28, 0, 0, 0, 1.15],
        [0.43, 0, 0, 0, 0.82],
        [0.57, 0, 0, 0, 1.18],
        [0.75, 0, 0, 0, 0.8],
        [0.89, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Atom as AtomIcon };
