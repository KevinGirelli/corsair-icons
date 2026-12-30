"use client";
// Generated from icons/motion/slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Slash as SlashStatic } from "@/registry/default/components/icons/slash";

export const Slash = /* @__PURE__ */ createAnimatedIcon(SlashStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 1.1, -1.1],
        [0.27, -1.2, 1.2, 0, 0.94],
        [0.4, 1.2, -1.2],
        [0.53, -1.3, 1.3, 0, 0.9],
        [0.72, 0, 0, -22, 0.92],
        [0.88, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Slash as SlashIcon };
