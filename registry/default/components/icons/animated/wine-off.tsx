"use client";
// Generated from icons/motion/wine-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WineOff as WineOffStatic } from "@/registry/default/components/icons/wine-off";

export const WineOff = /* @__PURE__ */ createAnimatedIcon(WineOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0.5],
        [0.24],
        [0.36, 0, 0, 0, 1, 1, 0.35],
        [0.48, 0, 0, 0, 1, 1, 0.8],
        [0.59, 0, 0, 0, 1, 1, 0.3],
        [0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.02],
        [0.48, 0, 0, 0, 0.96],
        [0.59, 0, 0, 0, 0.88],
        [0.74, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.24, 0, 0, 2],
        [0.36, 0, 0, -5],
        [0.48, 0, 0, 1],
        [0.59, 0, 0, 1.5],
        [0.74, 0, -1, -3.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { WineOff as WineOffIcon };
