"use client";
// Generated from icons/motion/tv-minimal-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TvMinimalPlay as TvMinimalPlayStatic } from "@/registry/default/components/icons/tv-minimal-play";

export const TvMinimalPlay = /* @__PURE__ */ createAnimatedIcon(TvMinimalPlayStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.93],
        [0.32, 0, -1.7],
        [0.5, 0, 0.5, 0, 1.03, 0.94],
        [0.66, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [11.5, 10],
      run: [
        [0],
        [0.14, 0, 0.6, 0, 0.86],
        [0.32, 0, -1.85],
        [0.5, 0, 1.1, 0, 0.94],
        [0.66, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.46],
        [0.58, 0, 0.8, 0, 0.82, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { TvMinimalPlay as TvMinimalPlayIcon };
