"use client";
// Generated from icons/motion/panels-top-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelsTopLeft as PanelsTopLeftStatic } from "@/registry/default/components/icons/panels-top-left";

export const PanelsTopLeft = /* @__PURE__ */ createAnimatedIcon(PanelsTopLeftStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.26, 0, -2.1],
        [0.48],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [9, 22],
      run: [
        [0],
        [0.26, 0, 0, 0, 1, 1.175],
        [0.48],
        [0.7, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelsTopLeft as PanelsTopLeftIcon };
