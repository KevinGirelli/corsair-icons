"use client";
// Generated from icons/motion/view.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { View as ViewStatic } from "@/registry/default/components/icons/view";

export const View = /* @__PURE__ */ createAnimatedIcon(ViewStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, 1.2],
        [0.68, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0, -1.2],
        [0.68, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.24, -2.5],
        [0.34, -2.5],
        [0.56, 2.5],
        [0.68, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.86],
        [0.68, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { View as ViewIcon };
