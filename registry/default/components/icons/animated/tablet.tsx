"use client";
// Generated from icons/motion/tablet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tablet as TabletStatic } from "@/registry/default/components/icons/tablet";

export const Tablet = /* @__PURE__ */ createAnimatedIcon(TabletStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 8],
        [0.38, 0, 0, -94, 0.93],
        [0.46, 0, 0, -90, 0.93],
        [0.56, 0, 0, -90, 0.93],
        [0.8, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Tablet as TabletIcon };
