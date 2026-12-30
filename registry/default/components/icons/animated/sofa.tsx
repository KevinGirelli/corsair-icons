"use client";
// Generated from icons/motion/sofa.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sofa as SofaStatic } from "@/registry/default/components/icons/sofa";

export const Sofa = /* @__PURE__ */ createAnimatedIcon(SofaStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.24, 0, 0, -8],
        [0.36, 0, 0, 6],
        [0.48, 0, 0, -3],
        [0.64, 1.6],
        [0.82, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, -1.2],
        [0.24, 0, 0, 1.4],
        [0.36, 0, 0, -1],
        [0.48, 0, 0, 0, 1.03, 0.92],
        [0.64, 0, -1, 0, 0.99, 1.03],
        [0.82, 0, 0, 0, 1.01, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Sofa as SofaIcon };
