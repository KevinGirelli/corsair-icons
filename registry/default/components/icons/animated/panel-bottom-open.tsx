"use client";
// Generated from icons/motion/panel-bottom-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelBottomOpen as PanelBottomOpenStatic } from "@/registry/default/components/icons/panel-bottom-open";

export const PanelBottomOpen = /* @__PURE__ */ createAnimatedIcon(PanelBottomOpenStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, 0, -1.1],
        [0.32, 0, 0.9],
        [0.56, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.36],
        [0.62, 0, -2.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelBottomOpen as PanelBottomOpenIcon };
