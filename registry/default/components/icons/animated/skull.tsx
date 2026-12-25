"use client";
// Generated from icons/motion/skull.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Skull as SkullStatic } from "@/registry/default/components/icons/skull";

export const Skull = /* @__PURE__ */ createAnimatedIcon(SkullStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.85],
        [0.32, -2],
        [0.48, 0.85],
        [0.66, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.12],
        [0.32, -1.2],
        [0.48],
        [0.66, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Skull as SkullIcon };
