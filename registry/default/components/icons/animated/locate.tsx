"use client";
// Generated from icons/motion/locate.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Locate as LocateStatic } from "@/registry/default/components/icons/locate";

export const Locate = /* @__PURE__ */ createAnimatedIcon(LocateStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, -1, 0.6],
        [0.17, 0.9, -0.5],
        [0.26, -0.5, -0.4],
        [0.34, 0.4, 0.3],
        [0.47],
        [0.66, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.47, 0, 0, 0, 0.9],
        [0.64, 0, 0, 0, 1.06],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [5, 12],
      run: [
        [0],
        [0.34],
        [0.47, 0.7, 0, 0, 0.9, 1],
        [0.64, -0.42, 0, 0, 1.08, 1],
        [0.82, 0.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [19, 12],
      run: [
        [0],
        [0.34],
        [0.47, -0.7, 0, 0, 0.9, 1],
        [0.64, 0.42, 0, 0, 1.08, 1],
        [0.82, -0.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 5],
      run: [
        [0],
        [0.34],
        [0.47, 0, 0.7, 0, 1, 0.9],
        [0.64, 0, -0.42, 0, 1, 1.08],
        [0.82, 0, 0.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 19],
      run: [
        [0],
        [0.34],
        [0.47, 0, -0.7, 0, 1, 0.9],
        [0.64, 0, 0.42, 0, 1, 1.08],
        [0.82, 0, -0.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Locate as LocateIcon };
