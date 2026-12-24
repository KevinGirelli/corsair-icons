"use client";
// Generated from icons/motion/slice.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Slice as SliceStatic } from "@/registry/default/components/icons/slice";

export const Slice = /* @__PURE__ */ createAnimatedIcon(SliceStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [2, 20],
      run: [
        [0],
        [0.22, 0, 0, -8],
        [0.38, 1, 0, 3],
        [0.56, 1, 0, -5],
        [0.7, 1.6, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Slice as SliceIcon };
