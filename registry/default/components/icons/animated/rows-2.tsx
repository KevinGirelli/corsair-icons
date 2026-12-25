"use client";
// Generated from icons/motion/rows-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rows2 as Rows2Static } from "@/registry/default/components/icons/rows-2";

export const Rows2 = /* @__PURE__ */ createAnimatedIcon(Rows2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, -1.6, 0, 6],
        [0.34, 1, 0, -9],
        [0.56, -0.4, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14, -1.6],
        [0.34, 1],
        [0.56, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Rows2 as Rows2Icon };
