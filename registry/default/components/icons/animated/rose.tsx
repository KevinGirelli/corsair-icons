"use client";
// Generated from icons/motion/rose.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rose as RoseStatic } from "@/registry/default/components/icons/rose";

export const Rose = /* @__PURE__ */ createAnimatedIcon(RoseStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [9.8, 12],
      run: [
        [0],
        [0.1, 0, 0, 5],
        [0.23, 0, 0, -5],
        [0.35, 0, 0, 9],
        [0.48, 0, 0, 9],
        [0.65, 0, 0, -10],
        [0.82, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [4.5, 17],
      run: [
        [0],
        [0.1, 0, 0, -4],
        [0.23, 0, 0, 6],
        [0.35, 0, 0, -3],
        [0.48],
        [0.65, 0, 0, 9],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [2, 22],
      run: [
        [0],
        [0.1, 0, 0, -2],
        [0.23, 0, 0, 2],
        [0.35, 0, 0, -3],
        [0.48, 0, 0, -3],
        [0.65, 0, 0, 6],
        [0.82, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Rose as RoseIcon };
