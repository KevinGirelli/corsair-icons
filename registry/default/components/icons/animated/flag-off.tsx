"use client";
// Generated from icons/motion/flag-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlagOff as FlagOffStatic } from "@/registry/default/components/icons/flag-off";

export const FlagOff = /* @__PURE__ */ createAnimatedIcon(FlagOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 16],
      run: [
        [0],
        [0.12, 0, -0.5, -2],
        [0.26, 0, 0.4, 2],
        [0.4, 0, -0.1],
        [0.5, 0, 0.5],
        [0.65, 0, -1.05],
        [0.82, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [14, 8],
      run: [
        [0],
        [0.14, 0, 0, -2],
        [0.28, 0, 0, 3],
        [0.41, -0.2, 0.2],
        [0.51, -0.2, 0.2],
        [0.66, 0.9, -0.9, 3],
        [0.83, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [4, 22],
      run: [
        [0],
        [0.4, 0, 0, -1.5],
        [0.51, 0, 0, -2],
        [0.65, 1, 0, 2.5],
        [0.83, 0, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, 0, 0.98],
        [0.65, 0, 0, 0, 1.08],
        [0.82, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FlagOff as FlagOffIcon };
