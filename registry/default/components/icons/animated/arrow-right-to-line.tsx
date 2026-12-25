"use client";
// Generated from icons/motion/arrow-right-to-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRightToLine as ArrowRightToLineStatic } from "@/registry/default/components/icons/arrow-right-to-line";

export const ArrowRightToLine = /* @__PURE__ */ createAnimatedIcon(ArrowRightToLineStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [17, 12],
      run: [
        [0],
        [0.2, -3.2],
        [0.4, 1.7],
        [0.49, 1.7, 0, 9],
        [0.58, 1.6, 0, -8],
        [0.67, 1.4, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.36],
        [0.42, 1.5],
        [0.67, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
  ],
});
export { ArrowRightToLine as ArrowRightToLineIcon };
