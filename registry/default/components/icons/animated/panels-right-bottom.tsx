"use client";
// Generated from icons/motion/panels-right-bottom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelsRightBottom as PanelsRightBottomStatic } from "@/registry/default/components/icons/panels-right-bottom";

export const PanelsRightBottom = /* @__PURE__ */ createAnimatedIcon(PanelsRightBottomStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 15],
      run: [
        [0],
        [0.26, 0, -2.4],
        [0.48],
        [0.7, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.48],
        [0.7, 2.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelsRightBottom as PanelsRightBottomIcon };
