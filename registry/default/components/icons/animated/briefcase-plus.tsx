"use client";
// Generated from icons/motion/briefcase-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BriefcasePlus as BriefcasePlusStatic } from "@/registry/default/components/icons/briefcase-plus";

export const BriefcasePlus = /* @__PURE__ */ createAnimatedIcon(BriefcasePlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [19, 17],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.6],
        [0.38, 0, 0, 0, 1.18],
        [0.56, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [2, 20],
      run: [
        [0],
        [0.22],
        [0.4, -1.4, 0, -2.5],
        [0.6, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BriefcasePlus as BriefcasePlusIcon };
