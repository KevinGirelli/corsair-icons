"use client";
// Generated from icons/motion/cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cog as CogStatic } from "@/registry/default/components/icons/cog";

export const Cog = /* @__PURE__ */ createAnimatedIcon(CogStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0, 0, 0, -120],
        [0.16, 0, 0, -130],
        [0.64, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 6],
        [0.4, 0, 0, -11],
        [0.64, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.36],
    },
  ],
});
export { Cog as CogIcon };
