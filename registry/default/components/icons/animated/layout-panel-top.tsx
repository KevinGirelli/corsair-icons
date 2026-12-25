"use client";
// Generated from icons/motion/layout-panel-top.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutPanelTop as LayoutPanelTopStatic } from "@/registry/default/components/icons/layout-panel-top";

export const LayoutPanelTop = /* @__PURE__ */ createAnimatedIcon(LayoutPanelTopStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [21, 10],
      run: [
        [0],
        [0.22, 0, 0, 10],
        [0.5, 0, 0, 10],
        [0.62, 0, 0, -1],
        [0.74, 0, 0, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.34, 0, -2.4],
        [0.5, 0, -2.4],
        [0.6, 0, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.58],
        [0.68, 0, 1.1],
        [0.82, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { LayoutPanelTop as LayoutPanelTopIcon };
