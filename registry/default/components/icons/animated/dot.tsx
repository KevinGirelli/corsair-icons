"use client";
// Generated from icons/motion/dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dot as DotStatic } from "@/registry/default/components/icons/dot";

export const Dot = /* @__PURE__ */ createAnimatedIcon(DotStatic, {
  duration: 575,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1725,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.25],
        [0.24, 0, 0, 0, 1.15],
        [0.36, 0, 0, 0, 1.6],
        [0.48, 0, 0, 0, 1.4],
        [0.65, 0, 0, 0, 3],
        [0.84, 0, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.6],
        [0.24, 0.6],
        [0.36, -0.9],
        [0.48, 0.9],
        [0.65, 0, -3.6],
        [0.84, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Dot as DotIcon };
