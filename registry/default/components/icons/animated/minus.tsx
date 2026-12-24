"use client";
// Generated from icons/motion/minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Minus as MinusStatic } from "@/registry/default/components/icons/minus";

export const Minus = /* @__PURE__ */ createAnimatedIcon(MinusStatic, {
  duration: 250,
  easing: "ease-out",
  cycle: 800,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, 0, 0, 0.7, 1],
        [1],
      ],
    },
  ],
});
export { Minus as MinusIcon };
