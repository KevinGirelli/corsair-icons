"use client";
// Generated from icons/motion/ham.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ham as HamStatic } from "@/registry/default/components/icons/ham";

export const Ham = /* @__PURE__ */ createAnimatedIcon(HamStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [15, 9],
      run: [
        [0],
        [0.12, 0, 0, 5],
        [0.24, 0, 0, -3],
        [0.36, 0, 0, -7],
        [0.48, 0, 0, 4],
        [0.6, 0, 0, 10],
        [0.76, 0, 0, -9, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 3],
      origin: [15, 9],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.98],
        [0.24, 0, 0, 0, 1.01],
        [0.36, 0, 0, 0, 0.96],
        [0.48, 0, 0, 0, 1.01],
        [0.6, 0, 0, 0, 0.91],
        [0.76, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.24, 0, 0, 2],
        [0.36, 0, 0, 3.5],
        [0.48, 0, 0, -3],
        [0.6, -0.3, 0.3],
        [0.76, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Ham as HamIcon };
