"use client";
// Generated from icons/motion/tv-minimal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TvMinimal as TvMinimalStatic } from "@/registry/default/components/icons/tv-minimal";

export const TvMinimal = /* @__PURE__ */ createAnimatedIcon(TvMinimalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.96, 0.86],
        [0.42, 0, 0, 0, 0.96, 0.86],
        [0.6, 0, 0, 0, 1.03, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 11.5],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 1, 0],
        [0.12, 0, 0, 0, 0.15, 1],
        [0.34],
        [0.44],
        [0.56, 0, -1.5, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.3, 0, 0.2, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.42],
        [0.58, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  add: [
    [
      "path",
      { d: "M6.5 10h11", opacity: "0" },
    ],
  ],
});
export { TvMinimal as TvMinimalIcon };
