"use client";
// Generated from icons/motion/flag-triangle-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlagTriangleLeft as FlagTriangleLeftStatic } from "@/registry/default/components/icons/flag-triangle-left";

export const FlagTriangleLeft = /* @__PURE__ */ createAnimatedIcon(FlagTriangleLeftStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [18, 22],
      run: [
        [0],
        [0.11, 0, 0, -8],
        [0.22, 0, 0, 4],
        [0.32, 0, 0, -1],
        [0.45, 0, 0.4, -8],
        [0.52, 0, 0, -7],
        [0.66, 0.8, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { FlagTriangleLeft as FlagTriangleLeftIcon };
