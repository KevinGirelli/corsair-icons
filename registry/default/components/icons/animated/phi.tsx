"use client";
// Generated from icons/motion/phi.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Phi as PhiStatic } from "@/registry/default/components/icons/phi";

export const Phi = /* @__PURE__ */ createAnimatedIcon(PhiStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.08, 0.92],
        [0.28, 0, 0, 0, 0.92, 1.05],
        [0.42, 0, 0, 0, 1.1, 0.92],
        [0.56, 0, 0, 0, 0.89, 1.06],
        [0.75, 0, 0, 0, 1.08],
        [0.9, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.28, 0, 0, 7],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, 6],
        [0.75, 0, 0, -3],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Phi as PhiIcon };
