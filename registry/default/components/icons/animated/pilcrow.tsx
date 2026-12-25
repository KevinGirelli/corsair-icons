"use client";
// Generated from icons/motion/pilcrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pilcrow as PilcrowStatic } from "@/registry/default/components/icons/pilcrow";

export const Pilcrow = /* @__PURE__ */ createAnimatedIcon(PilcrowStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, -0.6],
        [0.3, 0.9, 0.3],
        [0.44, 0.9],
        [0.6, 2.4, 0.3],
        [0.74, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [17, 4],
      run: [
        [0],
        [0.14, -0.6, 0, -9],
        [0.3, 0.9, 0.3],
        [0.44, 0.9, 0, -9],
        [0.6, 2.4, 0.3],
        [0.74, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [13, 4],
      run: [
        [0],
        [0.14, -0.6],
        [0.3, 0.9, 0.3, 6],
        [0.44, 0.9],
        [0.6, 2.4, 0.3, 6],
        [0.74, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { Pilcrow as PilcrowIcon };
