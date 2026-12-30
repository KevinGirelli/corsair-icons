"use client";
// Generated from icons/motion/line-squiggle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineSquiggle as LineSquiggleStatic } from "@/registry/default/components/icons/line-squiggle";

export const LineSquiggle = /* @__PURE__ */ createAnimatedIcon(LineSquiggleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -6, 1.03, 0.96],
        [0.26, 0, 0, 5, 0.96, 1.03],
        [0.39, 0, 0, -10, 1.04, 0.94],
        [0.52, 0, 0, 8, 0.94, 1.04],
        [0.7, 0, 0, -14, 0.94],
        [0.87, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, -1],
        [0.26, 1],
        [0.39, -1.3],
        [0.52, 1.2],
        [0.7, 0, -1],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { LineSquiggle as LineSquiggleIcon };
