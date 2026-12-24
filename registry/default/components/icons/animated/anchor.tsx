"use client";
// Generated from icons/motion/anchor.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Anchor as AnchorStatic } from "@/registry/default/components/icons/anchor";

export const Anchor = /* @__PURE__ */ createAnimatedIcon(AnchorStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      origin: [12, 4],
      run: [
        [0],
        [0.18, 0, -2.2],
        [0.34, 0, 1],
        [0.5, 0, 0, 8],
        [0.67, 0, 0, -5.5],
        [0.83, 0, 0, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.3],
        [0.384, 0, 0, 0, 1.04, 0.87],
        [0.538, 0, 0, 5],
        [0.706, 0, 0, -4],
        [0.86, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Anchor as AnchorIcon };
