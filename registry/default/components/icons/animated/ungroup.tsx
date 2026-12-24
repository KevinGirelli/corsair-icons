"use client";
// Generated from icons/motion/ungroup.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ungroup as UngroupStatic } from "@/registry/default/components/icons/ungroup";

export const Ungroup = /* @__PURE__ */ createAnimatedIcon(UngroupStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 6.5],
      run: [
        [0],
        [0.24, 1.2, 0.45],
        [0.34, 1.2, 0.45],
        [0.56, -1.5, -1.4, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16, 17.5],
      run: [
        [0],
        [0.24, -1.2, -0.45],
        [0.34, -1.2, -0.45],
        [0.56, 1.5, 1.4, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Ungroup as UngroupIcon };
