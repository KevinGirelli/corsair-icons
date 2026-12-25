"use client";
// Generated from icons/motion/panel-bottom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelBottom as PanelBottomStatic } from "@/registry/default/components/icons/panel-bottom";

export const PanelBottom = /* @__PURE__ */ createAnimatedIcon(PanelBottomStatic, {
  duration: 420,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1260,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0, -0.8],
        [0.52, 0, 3.4],
        [1],
      ],
      pose: [1, 0, 3],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelBottom as PanelBottomIcon };
