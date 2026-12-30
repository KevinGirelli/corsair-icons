"use client";
// Generated from icons/motion/dna.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dna as DnaStatic } from "@/registry/default/components/icons/dna";

export const Dna = /* @__PURE__ */ createAnimatedIcon(DnaStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [7, 9],
      origin: [5, 17],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 1, 0.35],
        [0.21],
        [0.52, 0, 0, 0, 1, 1, 0.35],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 8],
      origin: [9, 15],
      run: [
        [0],
        [0.09],
        [0.19, 0, 0, 0, 1, 1, 0.35],
        [0.31],
        [0.62, 0, 0, 0, 1, 1, 0.35],
        [0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [15, 9],
      run: [
        [0],
        [0.19],
        [0.29, 0, 0, 0, 1, 1, 0.35],
        [0.41],
        [0.72, 0, 0, 0, 1, 1, 0.35],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4, 6],
      origin: [18, 7],
      run: [
        [0],
        [0.29],
        [0.39, 0, 0, 0, 1, 1, 0.35],
        [0.51],
        [0.82, 0, 0, 0, 1, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, -3],
        [0.4, 0, 0, 3, 1.02],
        [0.62, 0, 0, -5],
        [0.82, 0, -1, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Dna as DnaIcon };
