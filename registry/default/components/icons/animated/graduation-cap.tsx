"use client";
// Generated from icons/motion/graduation-cap.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GraduationCap as GraduationCapStatic } from "@/registry/default/components/icons/graduation-cap";

export const GraduationCap = /* @__PURE__ */ createAnimatedIcon(GraduationCapStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 15],
      run: [
        [0],
        [0.12, 0, 0.8, 0, 1.02, 0.95],
        [0.34, 0, -2.2, -5],
        [0.42, 0, -2.1, -4],
        [0.6, 0, 0.7, 0, 1.02, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [22, 10],
      run: [
        [0],
        [0.16],
        [0.34, 0, 0, 8],
        [0.52, 0, 0, -14],
        [0.68, 0, 0, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { GraduationCap as GraduationCapIcon };
