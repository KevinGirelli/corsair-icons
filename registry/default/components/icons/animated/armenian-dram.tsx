"use client";
// Generated from icons/motion/armenian-dram.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArmenianDram as ArmenianDramStatic } from "@/registry/default/components/icons/armenian-dram";

export const ArmenianDram = /* @__PURE__ */ createAnimatedIcon(ArmenianDramStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [17, 20],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -2],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -3],
        [0.73, 0, 0, -8, 1, 1.03],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [17, 10],
      run: [
        [0],
        [0.14, 0.6],
        [0.28, -0.6],
        [0.42, 1.1],
        [0.56, -0.5],
        [0.73, -1.4, -0.3],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [17, 14],
      run: [
        [0],
        [0.17, -0.5],
        [0.31, 0.6],
        [0.45, -1],
        [0.59, 0.6],
        [0.75, -1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.42, 0, 0.3],
        [0.56],
        [0.73, 0, -1.1],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ArmenianDram as ArmenianDramIcon };
