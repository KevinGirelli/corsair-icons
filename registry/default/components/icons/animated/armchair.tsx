"use client";
// Generated from icons/motion/armchair.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Armchair as ArmchairStatic } from "@/registry/default/components/icons/armchair";

export const Armchair = /* @__PURE__ */ createAnimatedIcon(ArmchairStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 0.96],
        [0.22, 0, 0, 0, 1, 0.99],
        [0.36, 0, 0, 0, 1.03, 0.92],
        [0.48, 0, 0, 0, 1.03, 0.91],
        [0.63, 0, -1.3, 0, 0.98, 1.05],
        [0.81, 0, 0.3, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.95],
        [0.23],
        [0.38, 0, 0, 0, 1, 0.92],
        [0.49, 0, 0, 0, 1, 0.92],
        [0.65, 0, 0, 0, 1, 1.09],
        [0.83, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Armchair as ArmchairIcon };
