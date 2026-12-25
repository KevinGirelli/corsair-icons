"use client";
// Generated from icons/motion/type-outline.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TypeOutline as TypeOutlineStatic } from "@/registry/default/components/icons/type-outline";

export const TypeOutline = /* @__PURE__ */ createAnimatedIcon(TypeOutlineStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.18, -0.8, -2, -6],
        [0.38, 1.5, -1.4, 8],
        [0.58, -1.2, -0.7, -6],
        [0.76, 0.6, -0.2, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { TypeOutline as TypeOutlineIcon };
