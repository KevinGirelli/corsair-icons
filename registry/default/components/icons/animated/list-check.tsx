"use client";
// Generated from icons/motion/list-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListCheck as ListCheckStatic } from "@/registry/default/components/icons/list-check";

export const ListCheck = /* @__PURE__ */ createAnimatedIcon(ListCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 5],
      run: [
        [0],
        [0.16, 0, 0, 6.5],
        [0.3, 0, 0, 6.5],
        [0.42, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.16, 0, 0, 6.5],
        [0.42, 0, 0, 6.5],
        [0.54, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.16, 0, 0, 8],
        [0.54, 0, 0, 8],
        [0.66, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [17, 20],
      run: [
        [0],
        [0.6],
        [0.74, 0, 0, -12, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ListCheck as ListCheckIcon };
