"use client";
// Generated from icons/motion/badge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Badge as BadgeStatic } from "@/registry/default/components/icons/badge";

export const Badge = /* @__PURE__ */ createAnimatedIcon(BadgeStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, -11],
        [0.54, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.14, -2.6, -2.6, 0, 0.5, 0.5, 0],
        [0.24, -1.6, -1.6, 0, 0.8],
        [0.5, 0.7, 0.7],
        [0.6, 1.1, 1.1, 0, 0.6, 0.6, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.45, 0, 0.55, 1)", "linear", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M8 14.5 14.5 8", opacity: "0" },
    ],
    [
      "path",
      { d: "M14 16.2 16.2 14", opacity: "0" },
    ],
  ],
});
export { Badge as BadgeIcon };
