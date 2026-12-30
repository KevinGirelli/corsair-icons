"use client";
// Generated from icons/motion/tag-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TagPlus as TagPlusStatic } from "@/registry/default/components/icons/tag-plus";

export const TagPlus = /* @__PURE__ */ createAnimatedIcon(TagPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [19, 13],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.12],
        [0.26, 0, 0, 0, 0.88],
        [0.4, 0, 0, 0, 1.14],
        [0.53, 0, 0, 0, 0.86],
        [0.71, 0, 0, 0, 1.16],
        [0.87, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3, 4],
      origin: [19, 13],
      run: [
        [0],
        [0.13, 0, 0, -2],
        [0.26, 0, 0, 2],
        [0.4, 0, 0, -3],
        [0.53, 0, 0, 3],
        [0.71, 0, 0, -6.3],
        [0.87, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0.3],
        [0.53, 0, 0.4],
        [0.71, 0, -1],
        [0.87, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { TagPlus as TagPlusIcon };
