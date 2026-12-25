"use client";
// Generated from icons/motion/text-align-justify-center.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextAlignJustifyCenter as TextAlignJustifyCenterStatic } from "@/registry/default/components/icons/text-align-justify-center";

export const TextAlignJustifyCenter = /* @__PURE__ */ createAnimatedIcon(TextAlignJustifyCenterStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 7],
        [0.42, 0, 0, -6],
        [0.64, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 19],
      run: [
        [0],
        [0.08],
        [0.3, -2, 0, 4],
        [0.4, -2, 0, -1],
        [0.56, 1.9, 0, -3],
        [0.78, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
  ],
});
export { TextAlignJustifyCenter as TextAlignJustifyCenterIcon };
