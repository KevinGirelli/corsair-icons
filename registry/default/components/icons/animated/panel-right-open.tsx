"use client";
// Generated from icons/motion/panel-right-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelRightOpen as PanelRightOpenStatic } from "@/registry/default/components/icons/panel-right-open";

export const PanelRightOpen = /* @__PURE__ */ createAnimatedIcon(PanelRightOpenStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, -1.1],
        [0.32, 0.9],
        [0.56, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.36],
        [0.62, -2.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelRightOpen as PanelRightOpenIcon };
