"use client";
// Generated from icons/motion/card-sim.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CardSim as CardSimStatic } from "@/registry/default/components/icons/card-sim";

export const CardSim = /* @__PURE__ */ createAnimatedIcon(CardSimStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.08, 0, -0.7],
        [0.17],
        [0.28, 0, 0, 0, 1.03, 0.94],
        [0.42, 0, -2, 6],
        [0.56, 0, -1.8, -6],
        [0.72, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 2, 3],
      run: [
        [0],
        [0.28],
        [0.42, 0, 0.8],
        [0.56, 0, -1.2],
        [0.72, 0, 0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CardSim as CardSimIcon };
