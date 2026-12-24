"use client";
// Generated from icons/motion/sun.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sun as SunStatic } from "@/registry/default/components/icons/sun";

export const Sun = /* @__PURE__ */ createAnimatedIcon(SunStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      origin: [12, 12],
      run: [
        [0, 0, 0, -45],
        [0.22, 0, 0, -54, 0.84],
        [0.66, 0, 0, 5, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.86],
        [0.56, 0, 0, 0, 1.16],
        [0.8, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
  ],
  tone: [0],
});
export { Sun as SunIcon };
