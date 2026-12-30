"use client";
// Generated from icons/motion/japanese-yen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { JapaneseYen as JapaneseYenStatic } from "@/registry/default/components/icons/japanese-yen";

export const JapaneseYen = /* @__PURE__ */ createAnimatedIcon(JapaneseYenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 11],
      run: [
        [0],
        [0.12, -1],
        [0.26, 0.6],
        [0.4],
        [0.54, -1.1],
        [0.72, 0, 0, 0, 1.08, 1],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.12, 0.8],
        [0.26],
        [0.4, 1.1],
        [0.54],
        [0.72, 0, 0, 0, 1.08, 1],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, -1.2],
        [0.26, 0, -1.4],
        [0.4, 0, 0.6, 0, 1.03, 0.95],
        [0.54, 0, -1.5],
        [0.72, 0, 0.7, 0, 1.05, 0.92],
        [0.88, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { JapaneseYen as JapaneseYenIcon };
