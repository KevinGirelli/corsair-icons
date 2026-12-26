"use client";
// Generated from icons/motion/wifi-low.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiLow as WifiLowStatic } from "@/registry/default/components/icons/wifi-low";

export const WifiLow = /* @__PURE__ */ createAnimatedIcon(WifiLowStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, -1.2],
        [0.2, 0, 0, 0, 0.8],
        [0.56, 0, 0, 0, 0.8],
        [0.7, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.1],
        [0.22, 0, -1.6, -14],
        [0.33, 0, 0.4],
        [0.45, 0, -1.6, 14],
        [0.56, 0, 0.4],
        [0.7, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { WifiLow as WifiLowIcon };
