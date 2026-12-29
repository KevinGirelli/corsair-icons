"use client";
// Generated from icons/motion/ear-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EarOff as EarOffStatic } from "@/registry/default/components/icons/ear-off";

export const EarOff = /* @__PURE__ */ createAnimatedIcon(EarOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 1.3, -1.3],
        [0.22],
        [0.34, 1.3, -1.3],
        [0.46],
        [0.62, -1, 0, -9],
        [0.72, -1, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.46],
        [0.62, -1, 0, -9],
        [0.72, -1, 0, -8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { EarOff as EarOffIcon };
