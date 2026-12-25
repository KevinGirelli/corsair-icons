"use client";
// Generated from icons/motion/panel-right-close.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelRightClose as PanelRightCloseStatic } from "@/registry/default/components/icons/panel-right-close";

export const PanelRightClose = /* @__PURE__ */ createAnimatedIcon(PanelRightCloseStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.18, -1.2],
        [0.32, 1.3],
        [0.58, 3.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32],
        [0.58, 3.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelRightClose as PanelRightCloseIcon };
