"use client";
// Generated from icons/motion/vector-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VectorSquare as VectorSquareStatic } from "@/registry/default/components/icons/vector-square";

export const VectorSquare = /* @__PURE__ */ createAnimatedIcon(VectorSquareStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.04, 0.94],
        [0.27, 0, 0, 0, 0.94, 1.04],
        [0.4, 0, 0, 0, 1.05, 0.92],
        [0.53, 0, 0, 0, 0.92, 1.05],
        [0.71, 0, 0, -14, 0.84],
        [0.88, 0, 0, 3, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.27, 0, 0, 5],
        [0.4, 0, 0, -7],
        [0.53, 0, 0, 7],
        [0.71, 0, -0.8],
        [0.88, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { VectorSquare as VectorSquareIcon };
