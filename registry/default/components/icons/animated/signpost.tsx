"use client";
// Generated from icons/motion/signpost.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Signpost as SignpostStatic } from "@/registry/default/components/icons/signpost";

export const Signpost = /* @__PURE__ */ createAnimatedIcon(SignpostStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 9.5],
      run: [
        [0],
        [0.18, -1.5, 0, -10],
        [0.34, -1.5, 0, -10],
        [0.56, 1.5, 0, 10],
        [0.66, 1.5, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Signpost as SignpostIcon };
