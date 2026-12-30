"use client";
// Generated from icons/motion/astroid.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Astroid as AstroidStatic } from "@/registry/default/components/icons/astroid";

export const Astroid = /* @__PURE__ */ createAnimatedIcon(AstroidStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 6, 0.88],
        [0.2, 0, 0, 2, 1.04],
        [0.37, 0, 0, -8, 0.85],
        [0.48, 0, 0, -3, 1.08],
        [0.69, 0, 0, 12, 0.94],
        [0.85, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.2],
        [0.48],
        [0.69, 1.4, -1],
        [0.85, 0.6, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Astroid as AstroidIcon };
