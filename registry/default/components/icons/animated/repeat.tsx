"use client";
// Generated from icons/motion/repeat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Repeat as RepeatStatic } from "@/registry/default/components/icons/repeat";

export const Repeat = /* @__PURE__ */ createAnimatedIcon(RepeatStatic, {
  duration: 760,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2280,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, -1.2],
        [0.3, 2.8],
        [0.48, -1],
        [0.64, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1.2],
        [0.3, -2.8],
        [0.48, 1],
        [0.64, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Repeat as RepeatIcon };
