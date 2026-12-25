"use client";
// Generated from icons/motion/layout-grid.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutGrid as LayoutGridStatic } from "@/registry/default/components/icons/layout-grid";

export const LayoutGrid = /* @__PURE__ */ createAnimatedIcon(LayoutGridStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: "center",
      run: [
        [0, 0, 0, -90],
        [0.16, 0, 0, -45, 0.9],
        [0.34, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1, 3],
      origin: "center",
      run: [
        [0, 0, 0, 90],
        [0.34, 0, 0, 90],
        [0.5, 0, 0, 45, 0.9],
        [0.68, 0, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { LayoutGrid as LayoutGridIcon };
