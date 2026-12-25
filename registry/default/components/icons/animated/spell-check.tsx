"use client";
// Generated from icons/motion/spell-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SpellCheck as SpellCheckStatic } from "@/registry/default/components/icons/spell-check";

export const SpellCheck = /* @__PURE__ */ createAnimatedIcon(SpellCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [10, 16],
      run: [
        [0],
        [0.08, -0.9],
        [0.17, 0.9],
        [0.26, -0.9],
        [0.35, 0.8],
        [0.46, 0, 0, 0, 1, 0.94],
        [0.62, 0, -1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [14.5, 20.5],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.6],
        [0.32, 0, 0, 0, 0.55],
        [0.44, 0, 0, 0, 1.1],
        [0.56, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SpellCheck as SpellCheckIcon };
