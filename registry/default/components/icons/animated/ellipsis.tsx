"use client";
// Generated from icons/motion/ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ellipsis as EllipsisStatic } from "@/registry/default/components/icons/ellipsis";

export const Ellipsis = /* @__PURE__ */ createAnimatedIcon(EllipsisStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.3, 0, -2],
        [0.6],
        [1],
      ],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.5, 0, -2],
        [0.8],
        [1],
      ],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.4],
        [0.7, 0, -2],
        [1],
      ],
    },
  ],
});
export { Ellipsis as EllipsisIcon };
