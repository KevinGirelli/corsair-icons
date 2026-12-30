"use client";
// Generated from icons/motion/percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Percent as PercentStatic } from "@/registry/default/components/icons/percent";

export const Percent = /* @__PURE__ */ createAnimatedIcon(PercentStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6.5, 6.5],
      run: [
        [0],
        [0.13, 0, 1],
        [0.26, 0, -0.4],
        [0.39],
        [0.52, 0, 1.2],
        [0.7, 0, -1.2, 0, 1.1],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17.5, 17.5],
      run: [
        [0],
        [0.13],
        [0.26, 0, -1.2],
        [0.39, 0, 0.3],
        [0.52, 0, -1],
        [0.7, 0, 1, 0, 1.1],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -4],
        [0.26, 0, 0, 4],
        [0.39, 0, 0, -5],
        [0.52, 0, 0, 5],
        [0.7, 0, 0, -10, 0.92],
        [0.87, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Percent as PercentIcon };
