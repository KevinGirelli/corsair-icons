"use client";
// Generated from icons/motion/shield-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldPlus as ShieldPlusStatic } from "@/registry/default/components/icons/shield-plus";

export const ShieldPlus = /* @__PURE__ */ createAnimatedIcon(ShieldPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, -1.4],
        [0.28, 0, 2.4, 0, 0.8],
        [0.4, 0, 2.4, 0, 0.8],
        [0.5, 0, 0, 0, 1.05],
        [0.58],
        [0.68, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 1.03, 0.9],
        [0.48, 0, 0, 0, 1.04],
        [0.56, 0, 0, 0, 1.01],
        [0.68, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.7],
    },
  ],
});
export { ShieldPlus as ShieldPlusIcon };
