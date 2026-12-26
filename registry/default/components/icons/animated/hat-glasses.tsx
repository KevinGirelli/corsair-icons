"use client";
// Generated from icons/motion/hat-glasses.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HatGlasses as HatGlassesStatic } from "@/registry/default/components/icons/hat-glasses";

export const HatGlasses = /* @__PURE__ */ createAnimatedIcon(HatGlassesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 11],
      run: [
        [0],
        [0.12, 0, 0.8],
        [0.46, 0, 0.8],
        [0.6, 0, -2.2, -9],
        [0.74, 0, -2.2, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [0, 3, 4],
      run: [
        [0],
        [0.12],
        [0.21, -1.7],
        [0.28, -1.7],
        [0.39, 1.7],
        [0.46, 1.7],
        [0.6],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.7],
    },
  ],
});
export { HatGlasses as HatGlassesIcon };
