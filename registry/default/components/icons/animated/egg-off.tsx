"use client";
// Generated from icons/motion/egg-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EggOff as EggOffStatic } from "@/registry/default/components/icons/egg-off";

export const EggOff = /* @__PURE__ */ createAnimatedIcon(EggOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.97],
        [0.24, 0, 0, 0, 1.01],
        [0.36, 0, 0, 0, 0.95],
        [0.48, 0, 0, 0, 1.01],
        [0.6, 0, 0, 0, 0.9],
        [0.75, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.36, 0.35, -0.35],
        [0.48],
        [0.6, -0.2, 0.2],
        [0.75, 0.76, -0.76, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.36, -0.25, 0.25],
        [0.48],
        [0.6, 0.1, -0.1],
        [0.75, -0.72, 0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, -1.5],
        [0.36, 0, 0, -4],
        [0.48, 0, 0, 2],
        [0.6, 0, 0, -1],
        [0.75, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { EggOff as EggOffIcon };
