"use client";
// Generated from icons/motion/zodiac-taurus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacTaurus as ZodiacTaurusStatic } from "@/registry/default/components/icons/zodiac-taurus";

export const ZodiacTaurus = /* @__PURE__ */ createAnimatedIcon(ZodiacTaurusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0, -11],
        [0.28, 0, 0, 11],
        [0.42, 0, 0, -15],
        [0.56, 0, 0, 15],
        [0.74, 0, 0, 0, 1.12, 0.9],
        [0.89, 0, 0, 0, 0.97, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.95, 1],
        [0.28, 0, 0, 0, 0.95, 1],
        [0.42, 0, 0, 0, 0.9, 1],
        [0.56, 0, 0, 0, 0.9, 1],
        [0.74, 0, 0, 0, 1.05, 1],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, -0.8],
        [0.28, 0.8],
        [0.42, -1.2, 0, -2],
        [0.56, 1.2, 0, 2],
        [0.74, 0, 0.3],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacTaurus as ZodiacTaurusIcon };
