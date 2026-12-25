"use client";
// Generated from icons/motion/funnel-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FunnelX as FunnelXStatic } from "@/registry/default/components/icons/funnel-x";

export const FunnelX = /* @__PURE__ */ createAnimatedIcon(FunnelXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.97, 1.02],
        [0.2],
        [0.38, 0, 0, 0, 0.92, 1.05],
        [0.47, 0, 0, 0, 1.08, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [19, 6],
      run: [
        [0],
        [0.13, -0.4, 0, 0, 0.9],
        [0.2, -0.2, 0, 0, 0.96],
        [0.38, -0.9, 0, -14, 0.8],
        [0.56, 1.9, -2, 70],
        [0.68, 1.7, -1.8, 80],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FunnelX as FunnelXIcon };
