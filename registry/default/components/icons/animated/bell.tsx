"use client";
// Generated from icons/motion/bell.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bell as BellStatic } from "@/registry/default/components/icons/bell";

export const Bell = /* @__PURE__ */ createAnimatedIcon(BellStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0, -15],
        [0.31, 0, 0, 13],
        [0.49, 0, 0, -9],
        [0.66, 0, 0, 5],
        [0.82, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.07, 0, 0, 2],
        [0.19, 0, 0, -17.5],
        [0.37, 0, 0, 15.5],
        [0.55, 0, 0, -11],
        [0.72, 0, 0, 6.5],
        [0.88, 0, 0, -2.5],
        [1],
      ],
    },
  ],
  tone: [1],
});
export { Bell as BellIcon };
