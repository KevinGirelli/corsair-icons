"use client";
// Generated from icons/motion/list-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListEnd as ListEndStatic } from "@/registry/default/components/icons/list-end";

export const ListEnd = /* @__PURE__ */ createAnimatedIcon(ListEndStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, 0, -1.7],
        [0.7, 0, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.08],
        [0.24, 0, -1.7],
        [0.74, 0, -1.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.8, 1],
        [0.4, 0, 0, 0, 0.88, 1],
        [0.5, 0, 0, 0, 0.78, 1],
        [0.64, 0, -1.9, 0, 1.05, 1],
        [0.78, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.3],
        [0.42, 1.2],
        [0.52, -1.1],
        [0.62, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { ListEnd as ListEndIcon };
