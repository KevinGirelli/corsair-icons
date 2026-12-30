"use client";
// Generated from icons/motion/candy-cane.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CandyCane as CandyCaneStatic } from "@/registry/default/components/icons/candy-cane";

export const CandyCane = /* @__PURE__ */ createAnimatedIcon(CandyCaneStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.3, 0.5],
        [0.25, 0.2, -0.35],
        [0.38],
        [0.49, -0.45, 0.75],
        [0.62, 0.25, -0.4],
        [0.78, -0.57, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [17.8, 4],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.25, 0, 0, 4],
        [0.38, 0, 0, 0.5],
        [0.49, 0, 0, -7.5],
        [0.62, 0, 0, 5],
        [0.78, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CandyCane as CandyCaneIcon };
