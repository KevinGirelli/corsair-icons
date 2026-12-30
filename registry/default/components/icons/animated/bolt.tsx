"use client";
// Generated from icons/motion/bolt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bolt as BoltStatic } from "@/registry/default/components/icons/bolt";

export const Bolt = /* @__PURE__ */ createAnimatedIcon(BoltStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 22],
        [0.22, 0, 0, 15],
        [0.35, 0, 0, 42],
        [0.46, 0, 0, 35],
        [0.66, 0, 0, 66],
        [0.84, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.22],
        [0.35, 0, 0.6],
        [0.46, 0, 1],
        [0.66, 0, -1],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Bolt as BoltIcon };
