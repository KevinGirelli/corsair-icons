"use client";
// Generated from icons/motion/list-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListX as ListXStatic } from "@/registry/default/components/icons/list-x";

export const ListX = /* @__PURE__ */ createAnimatedIcon(ListXStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [18, 12],
      run: [
        [0],
        [0.12, 1.4, 0, 8],
        [0.28, -1.6, 0, -8],
        [0.44, 1.4, 0, 8],
        [0.6, -0.8, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.3, 1],
        [0.28, 0, 0, 0, 0.45, 1],
        [0.4, 0, 0, 0, 0.28, 1],
        [0.52, 0, 0, 0, 0.4, 1],
        [0.6, 0, 0, 0, 0.36, 1],
        [0.78, 0, 0, 0, 1.07, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ListX as ListXIcon };
