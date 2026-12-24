"use client";
// Generated from icons/motion/stamp.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Stamp as StampStatic } from "@/registry/default/components/icons/stamp";

export const Stamp = /* @__PURE__ */ createAnimatedIcon(StampStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 18],
      run: [
        [0],
        [0.26, 0, -2.4, -7],
        [0.34, 0, -2.4, -6],
        [0.48, 0, 2, 0, 1.05, 0.92],
        [0.6, 0, 2, 0, 1.02, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1, 0],
        [0.46, 0, 0, 0, 0.8, 1, 0],
        [0.56, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Stamp as StampIcon };
