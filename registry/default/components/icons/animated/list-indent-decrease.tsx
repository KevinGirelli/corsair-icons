"use client";
// Generated from icons/motion/list-indent-decrease.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListIndentDecrease as ListIndentDecreaseStatic } from "@/registry/default/components/icons/list-indent-decrease";

export const ListIndentDecrease = /* @__PURE__ */ createAnimatedIcon(ListIndentDecreaseStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.28, 1.7],
        [0.4, 1.7],
        [0.52, -4],
        [0.62, -4],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.28, 0.8],
        [0.46, 0.8],
        [0.56, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [11, 5],
      run: [
        [0],
        [0.28, 0, 0, 9],
        [0.4, 0, 0, 9],
        [0.5, 0, 0, -4],
        [0.66, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [2],
      origin: [11, 19],
      run: [
        [0],
        [0.28, 0, 0, -9],
        [0.4, 0, 0, -9],
        [0.5, 0, 0, 4],
        [0.66, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { ListIndentDecrease as ListIndentDecreaseIcon };
