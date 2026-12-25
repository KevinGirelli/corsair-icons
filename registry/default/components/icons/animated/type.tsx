"use client";
// Generated from icons/motion/type.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Type as TypeStatic } from "@/registry/default/components/icons/type";

export const Type = /* @__PURE__ */ createAnimatedIcon(TypeStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0, -1.5],
        [0.26, 0, 2],
        [0.4, 0, -1.5],
        [0.54, 0, 2],
        [0.72, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.094],
        [0.26, 0, 0, 0, 1, 0.875],
        [0.4, 0, 0, 0, 1, 1.094],
        [0.54, 0, 0, 0, 1, 0.875],
        [0.72, 0, 0, 0, 1, 1.038],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.8, 1],
        [0.26, 0, 0, 0, 1.35, 1],
        [0.4, 0, 0, 0, 1.2, 1],
        [0.54, 0, 0, 0, 1.7, 1],
        [0.72, 0, 0, 0, 0.94, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Type as TypeIcon };
