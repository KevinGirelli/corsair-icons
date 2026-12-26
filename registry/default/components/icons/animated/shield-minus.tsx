"use client";
// Generated from icons/motion/shield-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldMinus as ShieldMinusStatic } from "@/registry/default/components/icons/shield-minus";

export const ShieldMinus = /* @__PURE__ */ createAnimatedIcon(ShieldMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9, 12],
      run: [
        [0],
        [0.08],
        [0.16, 0, 0, 0, 0.7, 1],
        [0.32, 0, 0, 0, 0.7, 1],
        [0.4, 0, 0, 0, 0.4, 1],
        [0.56, 0, 0, 0, 0.4, 1],
        [0.72, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, -1, 0, -8],
        [0.22],
        [0.32],
        [0.4, 1.4, 0, 8],
        [0.54],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ShieldMinus as ShieldMinusIcon };
