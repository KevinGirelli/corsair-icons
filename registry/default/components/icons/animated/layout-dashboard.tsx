"use client";
// Generated from icons/motion/layout-dashboard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutDashboard as LayoutDashboardStatic } from "@/registry/default/components/icons/layout-dashboard";

export const LayoutDashboard = /* @__PURE__ */ createAnimatedIcon(LayoutDashboardStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.12, -2.6, 0, 0, 1, 1, 0],
        [0.22, -3, 0, 0, 1, 1, 0],
        [0.42, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.15, 0, -2.6, 0, 1, 1, 0],
        [0.34, 0, -3, 0, 1, 1, 0],
        [0.54, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 2.6, 0, 0, 1, 1, 0],
        [0.46, 3, 0, 0, 1, 1, 0],
        [0.66, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.21, 0, 2.6, 0, 1, 1, 0],
        [0.58, 0, 3, 0, 1, 1, 0],
        [0.78, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
  tone: [0, 1, 2, 3],
});
export { LayoutDashboard as LayoutDashboardIcon };
