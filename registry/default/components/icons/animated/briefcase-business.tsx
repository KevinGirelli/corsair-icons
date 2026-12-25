"use client";
// Generated from icons/motion/briefcase-business.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BriefcaseBusiness as BriefcaseBusinessStatic } from "@/registry/default/components/icons/briefcase-business";

export const BriefcaseBusiness = /* @__PURE__ */ createAnimatedIcon(BriefcaseBusinessStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.6],
        [0.34, 0, -1.2, 0, 1.25],
        [0.52, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 6],
      run: [
        [0],
        [0.14],
        [0.32, 0, -0.4, 0, 1, 1.24],
        [0.52, 0, 0, 0, 1, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.2],
        [0.4, 0, 0.6, 0, 1, 1.22],
        [0.6, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BriefcaseBusiness as BriefcaseBusinessIcon };
