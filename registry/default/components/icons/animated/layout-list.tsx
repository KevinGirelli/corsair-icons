"use client";
// Generated from icons/motion/layout-list.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutList as LayoutListStatic } from "@/registry/default/components/icons/layout-list";

export const LayoutList = /* @__PURE__ */ createAnimatedIcon(LayoutListStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.12, 0, 0, -45, 0.92],
        [0.24, 0, 0, -90],
        [0.36, 0, 0, -90],
        [0.46, 0, 0, -45, 0.92],
        [0.58, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2, 3],
      origin: [14, 4],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.25, 1],
        [0.36, 0, 0, 0, 0.25, 1],
        [0.58, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, -45, 0.92],
        [0.48, 0, 0, -90],
        [0.58, 0, 0, -90],
        [0.68, 0, 0, -45, 0.92],
        [0.8, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4, 5],
      origin: [14, 15],
      run: [
        [0],
        [0.24],
        [0.48, 0, 0, 0, 0.25, 1],
        [0.58, 0, 0, 0, 0.25, 1],
        [0.8, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { LayoutList as LayoutListIcon };
