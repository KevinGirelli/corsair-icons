"use client";
// Generated from icons/motion/martini.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Martini as MartiniStatic } from "@/registry/default/components/icons/martini";

export const Martini = /* @__PURE__ */ createAnimatedIcon(MartiniStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 7],
        [0.21, 0, 0, -7],
        [0.32, 0, 0, 10],
        [0.43, 0, 0, -10],
        [0.56, 0, 0, 2],
        [0.72, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.21, 0, 0, 1],
        [0.32, 0, 0, -1.5],
        [0.43, 0, 0, 1.5],
        [0.56, 0, 0, 0, 1.03, 0.95],
        [0.72, 0, -1.1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Martini as MartiniIcon };
