"use client";
// Generated from icons/motion/pencil-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PencilOff as PencilOffStatic } from "@/registry/default/components/icons/pencil-off";

export const PencilOff = /* @__PURE__ */ createAnimatedIcon(PencilOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 10],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.25, 0, 0, 2],
        [0.4, 0, 0, 9],
        [0.48, 0, 0, 8],
        [0.58, -0.495, 0.495, 13],
        [0.7, -0.354, 0.354, 11],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12.8, 7.2],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.25, 0, 0, -2],
        [0.4, 0, 0, -9],
        [0.48, 0, 0, -8],
        [0.58, 0.566, -0.566, -15],
        [0.7, 0.424, -0.424, -13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0.5, 0.5],
        [0.25, 0.2, 0.2],
        [0.4, 0.9, 0.9],
        [0.48, 0.8, 0.8],
        [0.58, -0.7, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PencilOff as PencilOffIcon };
