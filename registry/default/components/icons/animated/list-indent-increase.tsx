"use client";
// Generated from icons/motion/list-indent-increase.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListIndentIncrease as ListIndentIncreaseStatic } from "@/registry/default/components/icons/list-indent-increase";

export const ListIndentIncrease = /* @__PURE__ */ createAnimatedIcon(ListIndentIncreaseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0, -7],
        [0.23, 1.2, -7],
        [0.38],
        [0.46, 1.2],
        [0.61, 0, 7],
        [0.69, 1.2, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.17],
        [0.28, 1.9],
        [0.72, 1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.4],
        [0.51, 1.9],
        [0.74, 1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.63],
        [0.74, 1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ListIndentIncrease as ListIndentIncreaseIcon };
