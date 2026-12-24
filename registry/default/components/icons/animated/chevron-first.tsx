"use client";
// Generated from icons/motion/chevron-first.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronFirst as ChevronFirstStatic } from "@/registry/default/components/icons/chevron-first";

export const ChevronFirst = /* @__PURE__ */ createAnimatedIcon(ChevronFirstStatic, {
  duration: 560,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1680,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 12],
      run: [
        [0],
        [0.2, 2.4, 0, 0, 0.92, 1],
        [0.38, -2],
        [0.46, -2.5, 0, 0, 0.86, 1.05],
        [0.64, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.37],
        [0.4834, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ChevronFirst as ChevronFirstIcon };
