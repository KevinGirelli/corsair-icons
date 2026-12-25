"use client";
// Generated from icons/motion/list-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListMinus as ListMinusStatic } from "@/registry/default/components/icons/list-minus";

export const ListMinus = /* @__PURE__ */ createAnimatedIcon(ListMinusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.12, -0.5],
        [0.26, 1.7],
        [0.52, 1.4],
        [0.7, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.12],
        [0.3, 0, 0, 0, 0.15, 1],
        [0.32, 0, 0, 0, 0.15, 1, 0],
        [0.54, 0, 0, 0, 0.15, 1, 0],
        [0.56, 0, 0, 0, 0.15, 1],
        [0.76, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.4, 0, 2.4],
        [0.52, 0, 2.4],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24],
        [0.4, 0, -2.4],
        [0.52, 0, -2.4],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ListMinus as ListMinusIcon };
