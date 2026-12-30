"use client";
// Generated from icons/motion/squirrel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Squirrel as SquirrelStatic } from "@/registry/default/components/icons/squirrel";

export const Squirrel = /* @__PURE__ */ createAnimatedIcon(SquirrelStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, 1],
        [0.36, 0, 0, 4.5],
        [0.48, 0, 0, 1.5],
        [0.61, 0, -0.4, 6],
        [0.79, -1, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [18, 13],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.12],
        [0.24, 0, 0, 0, 1, 1, 0.45],
        [0.36, 0, 0, 0, 1.12],
        [0.48],
        [0.61, 0, 0, 0, 1.12],
        [0.79, 0, 0, 0, 1, 1, 0.45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [15.2, 22],
      run: [
        [0],
        [0.24, 0, 0, -3],
        [0.36, 0, 0, 2],
        [0.48, 0, 0, -5],
        [0.61, 0, 0, 3],
        [0.79, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Squirrel as SquirrelIcon };
