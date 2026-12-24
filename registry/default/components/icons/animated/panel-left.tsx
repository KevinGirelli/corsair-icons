"use client";
// Generated from icons/motion/panel-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelLeft as PanelLeftStatic } from "@/registry/default/components/icons/panel-left";

export const PanelLeft = /* @__PURE__ */ createAnimatedIcon(PanelLeftStatic, {
  duration: 420,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1260,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0.8],
        [0.52, -3.4],
        [1],
      ],
      pose: [1, -3],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
  still: ["filled"],
});
export { PanelLeft as PanelLeftIcon };
