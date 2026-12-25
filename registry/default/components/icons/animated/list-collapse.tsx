"use client";
// Generated from icons/motion/list-collapse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListCollapse as ListCollapseStatic } from "@/registry/default/components/icons/list-collapse";

export const ListCollapse = /* @__PURE__ */ createAnimatedIcon(ListCollapseStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.22, 0, -3.4],
        [0.36, 0, -3.4],
        [0.51, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, 0, -6.8],
        [0.34, 0, -6.8],
        [0.55, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3, 4],
      origin: "center",
      run: [
        [0],
        [0.14, 0, 0, -12],
        [0.36, -0.8, 0, 90],
        [0.64, -0.8, 0, 90],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { ListCollapse as ListCollapseIcon };
