"use client";
// Generated from icons/motion/list-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListPlus as ListPlusStatic } from "@/registry/default/components/icons/list-plus";

export const ListPlus = /* @__PURE__ */ createAnimatedIcon(ListPlusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, -2, 0, 0, 1, 1, 0],
        [0.42, -2, 0, 0, 1, 1, 0],
        [0.62, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3, 4],
      origin: [18, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.8],
        [0.3, 0, 0, 0, 1.1],
        [0.44, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.38, 0, -1.7],
        [0.6, 0, -1.7],
        [0.76, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2],
        [0.38, 0, 1.7],
        [0.6, 0, 1.7],
        [0.76, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ListPlus as ListPlusIcon };
