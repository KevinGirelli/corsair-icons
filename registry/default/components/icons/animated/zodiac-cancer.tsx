"use client";
// Generated from icons/motion/zodiac-cancer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacCancer as ZodiacCancerStatic } from "@/registry/default/components/icons/zodiac-cancer";

export const ZodiacCancer = /* @__PURE__ */ createAnimatedIcon(ZodiacCancerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [17.5, 14.5],
      run: [
        [0],
        [0.14, 1, 0, 6],
        [0.28, -0.3],
        [0.42, 1.2, 0, 8],
        [0.56, -0.3],
        [0.74, 0, 0, -9],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1, 3],
      origin: [6.5, 9.5],
      run: [
        [0],
        [0.14, -0.3],
        [0.28, -1, 0, 6],
        [0.42, -0.3],
        [0.56, -1.2, 0, 8],
        [0.74, 0, 0, -9],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.5],
        [0.28, -0.5],
        [0.42, 0.7],
        [0.56, -0.7],
        [0.74, 0, 0, -7],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacCancer as ZodiacCancerIcon };
