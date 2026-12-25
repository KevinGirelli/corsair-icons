"use client";
// Generated from icons/motion/blend.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Blend as BlendStatic } from "@/registry/default/components/icons/blend";

export const Blend = /* @__PURE__ */ createAnimatedIcon(BlendStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0, 0, 0, 180],
        [0.12, 0, 0, 188],
        [0.38, 0, 0, 95, 0.8],
        [0.68, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "linear", 0.7],
    },
  ],
});
export { Blend as BlendIcon };
