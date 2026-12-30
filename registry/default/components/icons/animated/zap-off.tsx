"use client";
// Generated from icons/motion/zap-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZapOff as ZapOffStatic } from "@/registry/default/components/icons/zap-off";

export const ZapOff = /* @__PURE__ */ createAnimatedIcon(ZapOffStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -3, 0.98],
        [0.27, 0, 0, 1],
        [0.4, 0, 0, -4],
        [0.53, 0, 0, 2],
        [0.7, 0, 0, 6, 0.92],
        [0.86, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1],
      origin: [17, 7],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0.35],
        [0.27, 0.3, -0.3, 0, 1, 1, 0.6],
        [0.4, 0, 0, 0, 1, 1, 0.35],
        [0.53, 0.4, -0.4],
        [0.7, 0.8, -0.8, 0, 1, 1, 0.35],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [8, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0.35],
        [0.27, 0, 0, -2, 1, 1, 0.6],
        [0.4, 0, 0, 0, 1, 1, 0.35],
        [0.53, 0, 0, -3],
        [0.7, 0, 0, 0, 0.92, 0.92, 0.35],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { ZapOff as ZapOffIcon };
