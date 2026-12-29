"use client";
// Generated from icons/motion/plane-landing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlaneLanding as PlaneLandingStatic } from "@/registry/default/components/icons/plane-landing";

export const PlaneLanding = /* @__PURE__ */ createAnimatedIcon(PlaneLandingStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.13, 0, 0.4, 1],
        [0.25, -0.7, -1.7, -6],
        [0.41, 0.2, 0.6, 1],
        [0.53, 0.5, -1.1, -4],
        [0.66, 0.6, 0.5],
        [0.82, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.38],
        [0.46, 0, 0, 0, 0.92, 1],
        [0.57, 0, 0, 0, 1.02, 1],
        [0.69, 0, 0, 0, 0.95, 1],
        [0.84, 0, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { PlaneLanding as PlaneLandingIcon };
