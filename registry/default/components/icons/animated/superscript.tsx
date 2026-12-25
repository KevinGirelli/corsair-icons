"use client";
// Generated from icons/motion/superscript.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Superscript as SuperscriptStatic } from "@/registry/default/components/icons/superscript";

export const Superscript = /* @__PURE__ */ createAnimatedIcon(SuperscriptStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [4, 19],
      run: [
        [0],
        [0.12, -0.7, 0, 8],
        [0.22, 0, 0, -9],
        [0.42, -0.6, 0, 6],
        [0.52, 0, 0, -11],
        [0.72, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [18, 12],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.27, 0, -2.2, -9],
        [0.42, 0, 0.5],
        [0.6, 0, -4, 10],
        [0.78, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Superscript as SuperscriptIcon };
