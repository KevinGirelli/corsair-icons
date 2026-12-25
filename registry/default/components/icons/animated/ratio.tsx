"use client";
// Generated from icons/motion/ratio.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ratio as RatioStatic } from "@/registry/default/components/icons/ratio";

export const Ratio = /* @__PURE__ */ createAnimatedIcon(RatioStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.28, 0, 0, -45, 0.94],
        [0.44, 0, 0, -45, 0.94],
        [0.7, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0, 0, 0, 90],
        [0.28, 0, 0, 45, 0.94],
        [0.44, 0, 0, 45, 0.94],
        [0.7, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Ratio as RatioIcon };
