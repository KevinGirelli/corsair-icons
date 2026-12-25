"use client";
// Generated from icons/motion/heading.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading as HeadingStatic } from "@/registry/default/components/icons/heading";

export const Heading = /* @__PURE__ */ createAnimatedIcon(HeadingStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, 0, -1.25],
        [0.4, 0, 1.25],
        [0.6, 0, -0.8],
        [0.78, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 0, 1.25],
        [0.4, 0, -1.25],
        [0.6, 0, 0.8],
        [0.78, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 11.8],
        [0.4, 0, 0, -11.8],
        [0.6, 0, 0, 7.6],
        [0.78, 0, 0, -2.9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { Heading as HeadingIcon };
