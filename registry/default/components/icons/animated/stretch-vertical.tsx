"use client";
// Generated from icons/motion/stretch-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StretchVertical as StretchVerticalStatic } from "@/registry/default/components/icons/stretch-vertical";

export const StretchVertical = /* @__PURE__ */ createAnimatedIcon(StretchVerticalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 12],
      run: [
        [0],
        [0.252, 0, 0, 0, 1.04, 0.84],
        [0.504, 0, 0, 0, 0.93, 1.07],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [17, 12],
      run: [
        [0],
        [0.1],
        [0.352, 0, 0, 0, 1.04, 0.84],
        [0.604, 0, 0, 0, 0.93, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { StretchVertical as StretchVerticalIcon };
