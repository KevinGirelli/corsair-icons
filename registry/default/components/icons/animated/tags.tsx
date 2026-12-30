"use client";
// Generated from icons/motion/tags.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tags as TagsStatic } from "@/registry/default/components/icons/tags";

export const Tags = /* @__PURE__ */ createAnimatedIcon(TagsStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      origin: [10.5, 6.5],
      run: [
        [0],
        [0.1, 0, 0, -1.5],
        [0.19, 0, 0, 1.5],
        [0.29, 0, 0, -2],
        [0.4, 0, 0, 2],
        [0.69, 0.8, -0.8],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [5, 12],
      run: [
        [0],
        [0.12, -0.2, 0.2],
        [0.24],
        [0.4],
        [0.56, -0.8, 0.8],
        [0.69, 0.8, -0.8],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [10.5, 6.5],
      run: [
        [0],
        [0.1, 0, 0, 3],
        [0.19, 0, 0, -3],
        [0.29, 0, 0, 5],
        [0.4, 0, 0, -5],
        [0.69, 0, 0, 6.5],
        [0.86, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Tags as TagsIcon };
