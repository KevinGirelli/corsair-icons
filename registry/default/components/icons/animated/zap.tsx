"use client";
// Generated from icons/motion/zap.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Zap as ZapStatic } from "@/registry/default/components/icons/zap";

export const Zap = /* @__PURE__ */ createAnimatedIcon(ZapStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, -1.6, 0, 0.96, 1.04],
        [0.32, 0, 1.4, 0, 1.05, 0.92],
        [0.38, -0.7, 1.2, 0, 1, 1, 0.2],
        [0.46, 0.7, 0.9],
        [0.54, -0.5, 0.7, 0, 1, 1, 0.35],
        [0.62, 0, 0.8, 0, 1.02, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", "linear", "linear", "linear", 0.36],
    },
  ],
});
export { Zap as ZapIcon };
