"use client";
// Generated from icons/motion/rss.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rss as RssStatic } from "@/registry/default/components/icons/rss";

export const Rss = /* @__PURE__ */ createAnimatedIcon(RssStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [5, 19],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.5],
        [0.28, 0, 0, 0, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.1344],
        [0.2688, 0, 0, 0, 0.8],
        [0.4704, 0, 0, 0, 1.1],
        [0.84],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [4, 20],
      run: [
        [0],
        [0.16],
        [0.2944],
        [0.4288, 0, 0, 0, 0.8],
        [0.6304, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Rss as RssIcon };
