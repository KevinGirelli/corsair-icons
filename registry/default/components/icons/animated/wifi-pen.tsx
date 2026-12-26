"use client";
// Generated from icons/motion/wifi-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiPen as WifiPenStatic } from "@/registry/default/components/icons/wifi-pen";

export const WifiPen = /* @__PURE__ */ createAnimatedIcon(WifiPenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 21.4],
      run: [
        [0],
        [0.09, 0.5, -0.6],
        [0.18, 1, 0.4],
        [0.27, 1.5, -0.6],
        [0.36, 1.9, 0.4],
        [0.5, 1.2, -0.4, 8],
        [0.7, 1.2, -0.4, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.3096],
        [0.4128, 0, -1.7],
        [0.4988, 0, 0.4],
        [0.5848, 0, -1],
        [0.86],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.07],
        [0.3796],
        [0.4828, 0, -1.7],
        [0.5688, 0, 0.4],
        [0.6548, 0, -1],
        [0.93],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14],
        [0.4496],
        [0.5528, 0, -1.7],
        [0.6388, 0, 0.4],
        [0.7248, 0, -1],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { WifiPen as WifiPenIcon };
