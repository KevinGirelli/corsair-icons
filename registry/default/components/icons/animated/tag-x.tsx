"use client";
// Generated from icons/motion/tag-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TagX as TagXStatic } from "@/registry/default/components/icons/tag-x";

export const TagX = /* @__PURE__ */ createAnimatedIcon(TagXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19, 13],
      run: [
        [0],
        [0.12, 0, 0, -7],
        [0.23, 0, 0, 7],
        [0.35, 0, 0, -9, 0.95],
        [0.47, 0, 0, 9],
        [0.66, 0, 0, 0, 0.75],
        [0.84, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 3, 4],
      origin: [19, 13],
      run: [
        [0],
        [0.17, 0, 0, 1.5],
        [0.29, 0, 0, -1],
        [0.41, 0, 0, 2],
        [0.53, 0, 0, -2],
        [0.7, 0, 0, 6.3, 0.98],
        [0.86, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TagX as TagXIcon };
