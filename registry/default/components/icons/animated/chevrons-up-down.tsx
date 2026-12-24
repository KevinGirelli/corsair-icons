"use client";
// Generated from icons/motion/chevrons-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsUpDown as ChevronsUpDownStatic } from "@/registry/default/components/icons/chevrons-up-down";

export const ChevronsUpDown = /* @__PURE__ */ createAnimatedIcon(ChevronsUpDownStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.5, 0, 1.5],
        [1],
      ],
      pose: [1, 0, 1.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.5, 0, -1.5],
        [1],
      ],
      pose: [1, 0, -1.5],
    },
  ],
});
export { ChevronsUpDown as ChevronsUpDownIcon };
