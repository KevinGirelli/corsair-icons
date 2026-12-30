"use client";
// Generated from icons/motion/dna-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DnaOff as DnaOffStatic } from "@/registry/default/components/icons/dna-off";

export const DnaOff = /* @__PURE__ */ createAnimatedIcon(DnaOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 2],
        [0.42, 0, 0, -4, 0.97],
        [0.57, 0, 0, 2],
        [0.76, 0, 0, 5, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 4, 5],
      origin: [17, 7],
      run: [
        [0],
        [0.14, 0.3, -0.3],
        [0.28],
        [0.42, 0.5, -0.5],
        [0.57],
        [0.76, 0.6, -0.6, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2, 6, 7, 8, 9],
      origin: [7, 17],
      run: [
        [0],
        [0.14, -0.3, 0.3],
        [0.28],
        [0.42, -0.5, 0.5],
        [0.57],
        [0.76, -0.6, 0.6, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { DnaOff as DnaOffIcon };
