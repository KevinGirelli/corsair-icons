"use client";
// Generated from icons/motion/minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Minus as MinusStatic } from "@/registry/default/components/icons/minus";

export const Minus = /* @__PURE__ */ createAnimatedIcon(MinusStatic, {
  duration: 480,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1440,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.08, 1],
        [0.42, 0, 0, 0, 0.28, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Minus as MinusIcon };
