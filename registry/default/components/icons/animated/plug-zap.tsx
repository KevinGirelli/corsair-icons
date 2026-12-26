"use client";
// Generated from icons/motion/plug-zap.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlugZap as PlugZapStatic } from "@/registry/default/components/icons/plug-zap";

export const PlugZap = /* @__PURE__ */ createAnimatedIcon(PlugZapStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [17, 7],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.2],
        [0.16, 0, 0, 0, 0.85],
        [0.24, 0, 0, 0, 1.2],
        [0.36],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [2, 22],
      run: [
        [0],
        [0.42],
        [0.48, -1.2, 0.6, -4],
        [0.55, 0.4, -0.4, 3],
        [0.62, -1.2, 0.6, -4],
        [0.69, 0.4, -0.4, 3],
        [0.77, -1, 1, 0, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { PlugZap as PlugZapIcon };
