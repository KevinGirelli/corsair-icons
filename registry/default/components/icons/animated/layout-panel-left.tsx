"use client";
// Generated from icons/motion/layout-panel-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutPanelLeft as LayoutPanelLeftStatic } from "@/registry/default/components/icons/layout-panel-left";

export const LayoutPanelLeft = /* @__PURE__ */ createAnimatedIcon(LayoutPanelLeftStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 21],
      run: [
        [0],
        [0.24, 0, 0, 6],
        [0.36, 0, 0, 6],
        [0.56, 0, 0, -3],
        [0.74, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.25, 1.6],
        [0.36, 1.6],
        [0.5, -0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [21, 21],
      run: [
        [0],
        [0.18],
        [0.3, 0, 0, 0, 0.82],
        [0.44, 0, 0, 0, 0.82],
        [0.62, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { LayoutPanelLeft as LayoutPanelLeftIcon };
