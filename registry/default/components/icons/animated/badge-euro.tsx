"use client";
// Generated from icons/motion/badge-euro.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeEuro as BadgeEuroStatic } from "@/registry/default/components/icons/badge-euro";

export const BadgeEuro = /* @__PURE__ */ createAnimatedIcon(BadgeEuroStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.04, 0.9],
        [0.26],
        [0.39, 0, 0, 0, 1.05, 0.87],
        [0.51],
        [0.7, 0, 0, 0, 0.96, 1.05],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.88],
        [0.26],
        [0.39, 0, 0, 0, 1.04, 0.87],
        [0.51],
        [0.7, 0, 0, -8, 1.04],
        [0.86, 0, 0, 2, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.4],
        [0.26, 0, 0, -4],
        [0.39, 0, 0.4],
        [0.51, 0, 0, 4],
        [0.7, 0, -1.1, -6],
        [0.86, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeEuro as BadgeEuroIcon };
