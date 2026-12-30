"use client";
// Generated from icons/motion/tag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tag as TagStatic } from "@/registry/default/components/icons/tag";

export const Tag = /* @__PURE__ */ createAnimatedIcon(TagStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [7.5, 7.5],
      run: [
        [0],
        [0.15, 0, 0, 14],
        [0.29, 0, 0, -6],
        [0.44, 0, 0, 17],
        [0.59, 0, 0, -9],
        [0.74, 0, 0, 6],
        [0.88, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, -0.4],
        [0.44, 0, -1],
        [0.59, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Tag as TagIcon };
