"use client";
// Generated from icons/motion/panel-top.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelTop as PanelTopStatic } from "@/registry/default/components/icons/panel-top";

export const PanelTop = /* @__PURE__ */ createAnimatedIcon(PanelTopStatic, {
  duration: 420,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1260,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0, 0.8],
        [0.52, 0, -3.4],
        [1],
      ],
      pose: [1, 0, -3],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelTop as PanelTopIcon };
