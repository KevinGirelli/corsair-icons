"use client";
// Generated from icons/motion/pencil-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PencilLine as PencilLineStatic } from "@/registry/default/components/icons/pencil-line";

export const PencilLine = /* @__PURE__ */ createAnimatedIcon(PencilLineStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [20, 4],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.21, 0, 0, 0.5],
        [0.38, 0, 0, 9],
        [0.5, 0, 0, -6],
        [0.64, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.43],
        [0.6, 2.9],
        [0.74, 2.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PencilLine as PencilLineIcon };
