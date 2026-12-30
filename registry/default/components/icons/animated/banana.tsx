"use client";
// Generated from icons/motion/banana.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Banana as BananaStatic } from "@/registry/default/components/icons/banana";

export const Banana = /* @__PURE__ */ createAnimatedIcon(BananaStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0.7, 0, -3],
        [0.2, -0.4, 0, 2],
        [0.31, -1, 0, 6],
        [0.42, 0.4, 0, -3],
        [0.56, 0.9, 0, -7],
        [0.72, -1.4, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, -0.5],
        [0.31, 0, 0.2],
        [0.42, 0, -0.8],
        [0.56, 0, 0.4],
        [0.72, 0, -1],
        [0.86, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Banana as BananaIcon };
