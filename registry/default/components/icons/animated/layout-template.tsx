"use client";
// Generated from icons/motion/layout-template.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutTemplate as LayoutTemplateStatic } from "@/registry/default/components/icons/layout-template";

export const LayoutTemplate = /* @__PURE__ */ createAnimatedIcon(LayoutTemplateStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6.5],
      run: [
        [0],
        [0.2, 0, -0.7, 6],
        [0.44, 0, -0.7, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, -1],
        [0.44, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, 1.4],
        [0.44, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { LayoutTemplate as LayoutTemplateIcon };
