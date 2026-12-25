"use client";
// Generated from icons/motion/tv.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tv as TvStatic } from "@/registry/default/components/icons/tv";

export const Tv = /* @__PURE__ */ createAnimatedIcon(TvStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 7],
      run: [
        [0],
        [0.18, 0, 0, -14],
        [0.4, 0, 0, 13],
        [0.58, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.4],
        [0.48, -1.2],
        [0.57, 1.2],
        [0.66, -0.8],
        [0.75, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Tv as TvIcon };
