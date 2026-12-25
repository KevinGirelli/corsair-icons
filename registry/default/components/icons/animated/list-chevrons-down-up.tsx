"use client";
// Generated from icons/motion/list-chevrons-down-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListChevronsDownUp as ListChevronsDownUpStatic } from "@/registry/default/components/icons/list-chevrons-down-up";

export const ListChevronsDownUp = /* @__PURE__ */ createAnimatedIcon(ListChevronsDownUpStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0, -0.8],
        [0.34, 0, 2],
        [0.52, 0, 2],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.14, 0, 0.8],
        [0.34, 0, -2],
        [0.52, 0, -2],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16],
        [0.38, 0, 2],
        [0.52, 0, 2],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16],
        [0.38, 0, -2],
        [0.52, 0, -2],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.44, -2],
        [0.56, -2],
        [0.76, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ListChevronsDownUp as ListChevronsDownUpIcon };
