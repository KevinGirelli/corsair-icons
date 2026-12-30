"use client";
// Generated from icons/motion/panda.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Panda as PandaStatic } from "@/registry/default/components/icons/panda";

export const Panda = /* @__PURE__ */ createAnimatedIcon(PandaStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0.3, 1],
        [0.25, 0, 0, -6],
        [0.38, 0, 0.3, -1],
        [0.52, 0, 0, 7],
        [0.68, 0, 0.5, 3],
        [0.84, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 5],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.95],
        [0.25, 0, 0, 0, 1.03],
        [0.38, 0, 0, 0, 1, 0.95],
        [0.52, 0, 0, 0, 1.03],
        [0.68, 0, 0, 0, 1, 0.86],
        [0.84, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 17.5],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.19, 0, -0.3],
        [0.25],
        [0.38, 0, 0.5],
        [0.45, 0, -0.4],
        [0.68, 0, 0.2, 0, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Panda as PandaIcon };
