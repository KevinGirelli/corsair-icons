"use client";
// Generated from icons/motion/list-filter-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListFilterPlus as ListFilterPlusStatic } from "@/registry/default/components/icons/list-filter-plus";

export const ListFilterPlus = /* @__PURE__ */ createAnimatedIcon(ListFilterPlusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [19, 5],
      run: [
        [0, 0, 0, -90],
        [0.12, 0, 0, -102],
        [0.4, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.22],
        [0.36, 0, 1.8],
        [0.54, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.46, 0, 1.8, 0, 1.08, 1],
        [0.64, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 19],
      run: [
        [0],
        [0.42],
        [0.56, 0, 1.9, 0, 1.1, 1],
        [0.74, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ListFilterPlus as ListFilterPlusIcon };
