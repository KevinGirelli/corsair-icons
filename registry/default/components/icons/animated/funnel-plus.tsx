"use client";
// Generated from icons/motion/funnel-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FunnelPlus as FunnelPlusStatic } from "@/registry/default/components/icons/funnel-plus";

export const FunnelPlus = /* @__PURE__ */ createAnimatedIcon(FunnelPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19, 6],
      run: [
        [0, 0, 0, -90],
        [0.16, 0, 1.2, -90],
        [0.42, 0.4, -2.4, -45],
        [0.62, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, 1.2, 0, 1, 0.95],
        [0.32, 0, -0.9, 0, 1, 1.03],
        [0.56],
        [0.68, 0, 1, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { FunnelPlus as FunnelPlusIcon };
