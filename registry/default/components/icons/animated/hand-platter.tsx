"use client";
// Generated from icons/motion/hand-platter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandPlatter as HandPlatterStatic } from "@/registry/default/components/icons/hand-platter";

export const HandPlatter = /* @__PURE__ */ createAnimatedIcon(HandPlatterStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24, 0, 0, 1],
        [0.36, 0, -0.5, 4],
        [0.48, 0, -0.3, -2],
        [0.6, 0, 0.3],
        [0.75, 0, -1.4, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [5, 20],
      run: [
        [0],
        [0.12, 0, 0, 1.2],
        [0.24],
        [0.36, 0, 0, -1.8],
        [0.48, 0, 0, 1],
        [0.6, 0, 1],
        [0.75, 0, -0.3, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HandPlatter as HandPlatterIcon };
