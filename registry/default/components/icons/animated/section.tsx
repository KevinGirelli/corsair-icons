"use client";
// Generated from icons/motion/section.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Section as SectionStatic } from "@/registry/default/components/icons/section";

export const Section = /* @__PURE__ */ createAnimatedIcon(SectionStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 2],
      run: [
        [0],
        [0.16, 0, 0, 7],
        [0.38, 0, 0, -6],
        [0.6, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, -1.2, 0, -5],
        [0.43, 1, 0, 6],
        [0.65, -0.5, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Section as SectionIcon };
