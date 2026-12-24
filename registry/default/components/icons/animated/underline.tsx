"use client";
// Generated from icons/motion/underline.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Underline as UnderlineStatic } from "@/registry/default/components/icons/underline";

export const Underline = /* @__PURE__ */ createAnimatedIcon(UnderlineStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 20],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.23, 0, 0, 0, 0.1, 1, 0],
        [0.24, 0, 0, 0, 0.1, 1],
        [0.66],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.16, 0, 0.4, 0, 1.05, 0.92],
        [0.42, 0, -1.8, 0, 0.97, 1.03],
        [0.66, 0, 0, 0, 1.05, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Underline as UnderlineIcon };
