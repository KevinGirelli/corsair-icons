"use client";
// Generated from icons/motion/briefcase.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Briefcase as BriefcaseStatic } from "@/registry/default/components/icons/briefcase";

export const Briefcase = /* @__PURE__ */ createAnimatedIcon(BriefcaseStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 2],
      run: [
        [0],
        [0.18, 0, -0.7, 6],
        [0.36, 0, -0.7, -5],
        [0.5, 0, -0.6, 3],
        [0.64, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.08],
        [0.5, 0, 0, 0, 1, 1.07],
        [0.64, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Briefcase as BriefcaseIcon };
