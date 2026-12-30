"use client";
// Generated from icons/motion/galaxy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Galaxy as GalaxyStatic } from "@/registry/default/components/icons/galaxy";

export const Galaxy = /* @__PURE__ */ createAnimatedIcon(GalaxyStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -14],
        [0.31, 0, 0, -8],
        [0.47, 0, 0, -26],
        [0.61, 0, 0, -20],
        [0.8, 0, 0, 30, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.88],
        [0.31, 0, 0, 0, 1.1],
        [0.47, 0, 0, 0, 0.86],
        [0.61, 0, 0, 0, 1.12],
        [0.8, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -14, 1, 1, 0.4],
        [0.31, 0, 0, -8],
        [0.47, 0, 0, -26],
        [0.61, 0, 0, -20, 1, 1, 0.3],
        [0.8, 0, 0, 30, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -14],
        [0.31, 0, 0, -8, 1, 1, 0.4],
        [0.47, 0, 0, -26],
        [0.61, 0, 0, -20],
        [0.8, 0, 0, 30, 0.96, 0.96, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Galaxy as GalaxyIcon };
