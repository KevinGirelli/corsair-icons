"use client";
// Generated from icons/motion/tangent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tangent as TangentStatic } from "@/registry/default/components/icons/tangent";

export const Tangent = /* @__PURE__ */ createAnimatedIcon(TangentStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [10.5, 10.5],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 6],
        [0.56, 0, 0, -4],
        [0.74, -0.6, -0.6, -6],
        [0.89, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -4],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -6],
        [0.74, 0, 0, 7],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Tangent as TangentIcon };
