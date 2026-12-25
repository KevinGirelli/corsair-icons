"use client";
// Generated from icons/motion/text-align-justify-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextAlignJustifyStart as TextAlignJustifyStartStatic } from "@/registry/default/components/icons/text-align-justify-start";

export const TextAlignJustifyStart = /* @__PURE__ */ createAnimatedIcon(TextAlignJustifyStartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.4, 1],
        [0.27, 0, 0, 0, 0.6, 1],
        [0.4, 0, 0, 0, 0.8, 1],
        [0.52],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "linear"],
    },
    {
      parts: [3],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.14, -6],
        [0.27, -4],
        [0.4, -2],
        [0.52],
        [0.68, 0, 0, 0, 1, 1, 0],
        [0.84],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)"],
    },
  ],
  add: [
    [
      "path",
      { d: "M16.5 17v4", opacity: "0" },
    ],
  ],
});
export { TextAlignJustifyStart as TextAlignJustifyStartIcon };
