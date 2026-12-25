"use client";
// Generated from icons/motion/tablet-smartphone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TabletSmartphone as TabletSmartphoneStatic } from "@/registry/default/components/icons/tablet-smartphone";

export const TabletSmartphone = /* @__PURE__ */ createAnimatedIcon(TabletSmartphoneStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.04, 0.94],
        [0.24, 0, -2, 4],
        [0.38, 0, 0, 0, 1.04, 0.94],
        [0.54, 0, -2, -4],
        [0.68, 0, 0, 0, 1.04, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.12],
        [0.26, 0, 1],
        [0.4, 0, -0.9],
        [0.56, 0, 1],
        [0.7, 0, -0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { TabletSmartphone as TabletSmartphoneIcon };
