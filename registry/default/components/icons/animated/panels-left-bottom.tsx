"use client";
// Generated from icons/motion/panels-left-bottom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PanelsLeftBottom as PanelsLeftBottomStatic } from "@/registry/default/components/icons/panels-left-bottom";

export const PanelsLeftBottom = /* @__PURE__ */ createAnimatedIcon(PanelsLeftBottomStatic, {
  duration: 500,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.26, -2.4],
        [0.48],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [22, 15],
      run: [
        [0],
        [0.26, 0, 0, 0, 1.2, 1],
        [0.48],
        [0.7, 0, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { PanelsLeftBottom as PanelsLeftBottomIcon };
