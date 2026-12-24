"use client";
// Generated from icons/motion/grip-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GripVertical as GripVerticalStatic } from "@/registry/default/components/icons/grip-vertical";

export const GripVertical = /* @__PURE__ */ createAnimatedIcon(GripVerticalStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.4, 1],
        [1],
      ],
    },
    {
      parts: [3, 4, 5],
      run: [
        [0],
        [0.4, -1],
        [1],
      ],
    },
  ],
});
export { GripVertical as GripVerticalIcon };
