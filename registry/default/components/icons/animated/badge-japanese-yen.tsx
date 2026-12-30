"use client";
// Generated from icons/motion/badge-japanese-yen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeJapaneseYen as BadgeJapaneseYenStatic } from "@/registry/default/components/icons/badge-japanese-yen";

export const BadgeJapaneseYen = /* @__PURE__ */ createAnimatedIcon(BadgeJapaneseYenStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.27, 0, 0, 1],
        [0.41, 0, 0, -9],
        [0.54, 0, 0, -1],
        [0.72, 0, 0, 11],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.27, 0, 0, 1],
        [0.41, 0, 0, -9, 1, 0.95],
        [0.54, 0, 0, -1],
        [0.72, 0, 0, 11, 1, 0.88],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeJapaneseYen as BadgeJapaneseYenIcon };
