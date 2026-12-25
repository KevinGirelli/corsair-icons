"use client";
// Generated from icons/motion/briefcase-medical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BriefcaseMedical as BriefcaseMedicalStatic } from "@/registry/default/components/icons/briefcase-medical";

export const BriefcaseMedical = /* @__PURE__ */ createAnimatedIcon(BriefcaseMedicalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 13],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.25],
        [0.28, 0, 0, 0, 0.88],
        [0.42, 0, 0, 0, 1.2],
        [0.6, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.06],
        [0.2, -1],
        [0.32, 0.2],
        [0.48, -0.9],
        [0.64, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.06],
        [0.2, 1],
        [0.32, -0.2],
        [0.48, 0.9],
        [0.64, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BriefcaseMedical as BriefcaseMedicalIcon };
