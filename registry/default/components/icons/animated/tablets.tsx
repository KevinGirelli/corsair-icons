"use client";
// Generated from icons/motion/tablets.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tablets as TabletsStatic } from "@/registry/default/components/icons/tablets";

export const Tablets = /* @__PURE__ */ createAnimatedIcon(TabletsStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [7, 7],
      run: [
        [0],
        [0.14, 0, 0, -14],
        [0.27, 0, 0, 8],
        [0.42, 0, 0, -20, 0.94],
        [0.56, 0, 0, 6],
        [0.75, 0, 0, 18, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [17, 17],
      run: [
        [0],
        [0.2, 0, 0, 12],
        [0.34, 0, 0, -9],
        [0.49, 0, 0, 18, 0.94],
        [0.63, 0, 0, -6],
        [0.82, 0, 0, -16, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Tablets as TabletsIcon };
