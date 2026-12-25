"use client";
// Generated from icons/motion/subscript.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Subscript as SubscriptStatic } from "@/registry/default/components/icons/subscript";

export const Subscript = /* @__PURE__ */ createAnimatedIcon(SubscriptStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, -3.2],
        [0.34, 0, -2.8],
        [0.44, 0, 1.8],
        [0.62, 0, 1.8],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 1],
      origin: [4, 13],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, -9],
        [0.47, 0, 0, 13],
        [0.6, 0, 0, 11],
        [0.78, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Subscript as SubscriptIcon };
