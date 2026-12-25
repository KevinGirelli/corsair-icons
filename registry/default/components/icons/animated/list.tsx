"use client";
// Generated from icons/motion/list.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { List as ListStatic } from "@/registry/default/components/icons/list";

export const List = /* @__PURE__ */ createAnimatedIcon(ListStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.168, -1],
        [0.308, 2],
        [0.434, 1],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.14],
        [0.308, -1],
        [0.448, 2],
        [0.574, 1],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.28],
        [0.448, -1],
        [0.588, 2],
        [0.714, 1],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.28],
        [0.42, 1.9],
        [0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.14],
        [0.42],
        [0.56, 1.9],
        [0.84],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.28],
        [0.56],
        [0.7, 1.9],
        [0.98],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { List as ListIcon };
