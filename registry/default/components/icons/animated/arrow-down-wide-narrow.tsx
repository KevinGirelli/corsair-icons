"use client";
// Generated from icons/motion/arrow-down-wide-narrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownWideNarrow as ArrowDownWideNarrowStatic } from "@/registry/default/components/icons/arrow-down-wide-narrow";

export const ArrowDownWideNarrow = /* @__PURE__ */ createAnimatedIcon(ArrowDownWideNarrowStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 20],
      run: [
        [0],
        [0.2, 0, -1.8],
        [0.42, 0, 2.6, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 1.6],
        [0.3, -0.8],
        [0.46, 2],
        [0.62, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16, 3],
        [0.33, 0.2],
        [0.49, 3.6],
        [0.65, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.18, 5],
        [0.36, 1],
        [0.52, 6],
        [0.68, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowDownWideNarrow as ArrowDownWideNarrowIcon };
