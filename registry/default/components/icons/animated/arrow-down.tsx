"use client";
// Generated from icons/motion/arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDown as ArrowDownStatic } from "@/registry/default/components/icons/arrow-down";

export const ArrowDown = /* @__PURE__ */ createAnimatedIcon(ArrowDownStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.4, 0, 0, 0, 1, 1.1429],
        [1],
      ],
      pose: [1, 0, 0, 0, 1, 1.1429],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.4, 0, 2],
        [1],
      ],
      pose: [1, 0, 2],
    },
  ],
});
export { ArrowDown as ArrowDownIcon };
