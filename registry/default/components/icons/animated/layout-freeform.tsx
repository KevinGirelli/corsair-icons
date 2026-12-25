"use client";
// Generated from icons/motion/layout-freeform.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutFreeform as LayoutFreeformStatic } from "@/registry/default/components/icons/layout-freeform";

export const LayoutFreeform = /* @__PURE__ */ createAnimatedIcon(LayoutFreeformStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.16, 0.6, 0.6],
        [0.32, 0.6, 0.6],
        [0.5, -1, -0.8, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.16, 0, -1],
        [0.34, 0, -1],
        [0.52, 1.4, 1, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.16, -1],
        [0.36, -1],
        [0.56, 0.8, 1.5, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LayoutFreeform as LayoutFreeformIcon };
