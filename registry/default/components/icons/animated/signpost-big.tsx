"use client";
// Generated from icons/motion/signpost-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SignpostBig as SignpostBigStatic } from "@/registry/default/components/icons/signpost-big";

export const SignpostBig = /* @__PURE__ */ createAnimatedIcon(SignpostBigStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 7],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.84, 1],
        [0.3, 0, 0, 0, 1.22, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [14, 7],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 0.84, 1],
        [0.54, 0, 0, 0, 1.22, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SignpostBig as SignpostBigIcon };
