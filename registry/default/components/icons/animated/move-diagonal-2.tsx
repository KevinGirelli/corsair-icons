"use client";
// Generated from icons/motion/move-diagonal-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveDiagonal2 as MoveDiagonal2Static } from "@/registry/default/components/icons/move-diagonal-2";

export const MoveDiagonal2 = /* @__PURE__ */ createAnimatedIcon(MoveDiagonal2Static, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, -1.1, -1.1, 0, 0.929],
        [0.34, 2, 2, 0, 1.114],
        [0.46, 2.1, 2.1, 0, 0.957],
        [0.66, -2, -2, 0, 1.114],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [5, 5],
      run: [
        [0],
        [0.14, -0.6, -0.6],
        [0.34, 1.2, 1.2],
        [0.46, 2.4, 2.4],
        [0.66, -2.8, -2.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [19, 19],
      run: [
        [0],
        [0.14, -1.6, -1.6],
        [0.34, 2.8, 2.8],
        [0.46, 1.8, 1.8],
        [0.66, -1.2, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { MoveDiagonal2 as MoveDiagonal2Icon };
