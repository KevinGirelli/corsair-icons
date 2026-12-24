"use client";
// Generated from icons/motion/grip-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GripVertical as GripVerticalStatic } from "@/registry/default/components/icons/grip-vertical";

export const GripVertical = /* @__PURE__ */ createAnimatedIcon(GripVerticalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 4],
      origin: "center",
      run: [
        [0],
        [0.126, 0, 0.8],
        [0.378, 0, -3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 3],
      origin: "center",
      run: [
        [0],
        [0.05],
        [0.176, 0, 0.8],
        [0.428, 0, -3],
        [0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 5],
      origin: "center",
      run: [
        [0],
        [0.1],
        [0.226, 0, 0.8],
        [0.478, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { GripVertical as GripVerticalIcon };
