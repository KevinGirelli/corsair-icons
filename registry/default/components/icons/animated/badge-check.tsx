"use client";
// Generated from icons/motion/badge-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeCheck as BadgeCheckStatic } from "@/registry/default/components/icons/badge-check";

export const BadgeCheck = /* @__PURE__ */ createAnimatedIcon(BadgeCheckStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      run: [
        [0, 0, 0, -45],
        [1],
      ],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.6],
        [0.8, 0, 0, 0, 1.12],
        [1],
      ],
    },
  ],
  still: ["filled"],
  tone: [0],
});
export { BadgeCheck as BadgeCheckIcon };
