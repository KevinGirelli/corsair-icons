"use client";
// Generated from icons/motion/fan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Fan as FanStatic } from "@/registry/default/components/icons/fan";

export const Fan = /* @__PURE__ */ createAnimatedIcon(FanStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 9],
        [0.19, 0, 0, -2],
        [0.3, 0, 0, 14],
        [0.4, 0, 0, -3],
        [0.5, 0, 0, -10],
        [1, 0, 0, 360],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)"],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.9],
        [0.5, 0, 0, 0, 0.82],
        [0.66, 0, 0, 0, 1.15],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, 1],
        [0.19, 0, 0, -0.8],
        [0.3, 0, 0, 1.6],
        [0.4, 0, 0, -1],
        [0.5, 0, 0.4],
        [0.66, 0, -1, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Fan as FanIcon };
