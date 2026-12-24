"use client";
// Generated from icons/motion/text-align-center.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextAlignCenter as TextAlignCenterStatic } from "@/registry/default/components/icons/text-align-center";

export const TextAlignCenter = /* @__PURE__ */ createAnimatedIcon(TextAlignCenterStatic, {
  duration: 650,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.24, -4],
        [0.32, -4],
        [0.58, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.3, 2],
        [0.38, 2],
        [0.64, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { TextAlignCenter as TextAlignCenterIcon };
