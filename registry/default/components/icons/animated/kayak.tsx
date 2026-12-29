"use client";
// Generated from icons/motion/kayak.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Kayak as KayakStatic } from "@/registry/default/components/icons/kayak";

export const Kayak = /* @__PURE__ */ createAnimatedIcon(KayakStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, -8],
        [0.23, 0, 0, 8],
        [0.35, 0, 0, -8],
        [0.48, 0, 0, 6],
        [0.63, 0, 0, -8],
        [0.8, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.25, 0, 0, -5],
        [0.37, 0, 0, 5],
        [0.5, -0.5, 0.5, -2],
        [0.66, 1.3, -1.3, 1],
        [0.83, -0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Kayak as KayakIcon };
