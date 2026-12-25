"use client";
// Generated from icons/motion/list-restart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListRestart as ListRestartStatic } from "@/registry/default/components/icons/list-restart";

export const ListRestart = /* @__PURE__ */ createAnimatedIcon(ListRestartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [16.5, 15],
      run: [
        [0],
        [0.22, 0, 0, -22],
        [0.34, 0, 0, -22],
        [0.54, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.3, 1],
        [0.6, 0, 0, 0, 0.3, 1],
        [0.76, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.06],
        [0.2, 0, 0, 0, 0.3, 1],
        [0.48, 0, 0, 0, 0.3, 1],
        [0.66, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [3, 5],
      run: [
        [0],
        [0.12],
        [0.28, 0, 0, 0, 0.12, 1],
        [0.34, 0, 0, 0, 0.12, 1],
        [0.56, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ListRestart as ListRestartIcon };
