"use client";
// Generated from icons/motion/square-asterisk.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareAsterisk as SquareAsteriskStatic } from "@/registry/default/components/icons/square-asterisk";

export const SquareAsterisk = /* @__PURE__ */ createAnimatedIcon(SquareAsteriskStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 4, 0, 0.32],
        [0.28, 0, 4.3, 0, 0.32],
        [0.48, 0, -1.4, 0, 0.32],
        [0.6, 0, -0.6, 0, 1.1],
        [0.76, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.34, 0, 1.1],
        [0.5],
        [0.6, 0, 0, 0, 1.08],
        [0.76, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquareAsterisk as SquareAsteriskIcon };
