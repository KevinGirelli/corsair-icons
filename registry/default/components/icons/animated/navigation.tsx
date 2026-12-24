"use client";
// Generated from icons/motion/navigation.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Navigation as NavigationStatic } from "@/registry/default/components/icons/navigation";

export const Navigation = /* @__PURE__ */ createAnimatedIcon(NavigationStatic, {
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
        [0.18, 0, 0, -15],
        [0.38, 0, 0, 13],
        [0.54, -1.3, 1.3],
        [0.68, 1.4, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Navigation as NavigationIcon };
