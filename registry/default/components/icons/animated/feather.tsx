"use client";
// Generated from icons/motion/feather.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Feather as FeatherStatic } from "@/registry/default/components/icons/feather";

export const Feather = /* @__PURE__ */ createAnimatedIcon(FeatherStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [2, 22],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.36, 0, 0, 7],
        [0.5, 0, 0, -1],
        [0.61, 0, 0, 6],
        [0.7, 0, 0, -6],
        [0.79, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [2, 22],
      run: [
        [0],
        [0.18, 0, 0, -7],
        [0.36, 0, 0, 5.5],
        [0.5, 0, 0, -1],
        [0.61, 0, 0, 4],
        [0.7, 0, 0, -4.5],
        [0.79, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Feather as FeatherIcon };
