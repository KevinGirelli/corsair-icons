"use client";
// Generated from icons/motion/arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUp as ArrowUpStatic } from "@/registry/default/components/icons/arrow-up";

export const ArrowUp = /* @__PURE__ */ createAnimatedIcon(ArrowUpStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.4, 0, 0, 0, 1, 1.1429],
        [1],
      ],
      pose: [1, 0, 0, 0, 1, 1.1429],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.4, 0, -2],
        [1],
      ],
      pose: [1, 0, -2],
    },
  ],
});
export { ArrowUp as ArrowUpIcon };
