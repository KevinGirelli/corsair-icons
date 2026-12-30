"use client";
// Generated from icons/motion/can-soda.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CanSoda as CanSodaStatic } from "@/registry/default/components/icons/can-soda";

export const CanSoda = /* @__PURE__ */ createAnimatedIcon(CanSodaStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 7],
      run: [
        [0],
        [0.11, 0, 0.6],
        [0.22, 0, -0.4],
        [0.33, 0, 1],
        [0.44, 0, -0.6],
        [0.57, 0, 1.4],
        [0.72, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.11, 0, -0.6],
        [0.22, 0, 0.4],
        [0.33, 0, -1],
        [0.44, 0, 0.6],
        [0.57, 0, -1.4],
        [0.72, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 3],
        [0.22, 0, 0, -3],
        [0.33, 0, 0, 4.5],
        [0.44, 0, 0, -4.5],
        [0.57, 0, 0, 0, 1.03, 0.96],
        [0.72, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CanSoda as CanSodaIcon };
