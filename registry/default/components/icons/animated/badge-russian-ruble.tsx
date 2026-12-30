"use client";
// Generated from icons/motion/badge-russian-ruble.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeRussianRuble as BadgeRussianRubleStatic } from "@/registry/default/components/icons/badge-russian-ruble";

export const BadgeRussianRuble = /* @__PURE__ */ createAnimatedIcon(BadgeRussianRubleStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 21.5],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.95],
        [0.27, 0, 0, 0, 0.91],
        [0.41, 0, 0, 0, 0.87],
        [0.55, 0, 0, 0, 0.83],
        [0.76, 0, 0, 0, 1.03],
        [0.9, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21.5],
      run: [
        [0],
        [0.13, 0, 0, -5],
        [0.27, 0, 0, 5],
        [0.41, 0, 0, -5],
        [0.55, 0, 0, 5],
        [0.76, 0, -1],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeRussianRuble as BadgeRussianRubleIcon };
