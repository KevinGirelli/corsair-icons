"use client";
// Generated from icons/motion/wifi-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiCog as WifiCogStatic } from "@/registry/default/components/icons/wifi-cog";

export const WifiCog = /* @__PURE__ */ createAnimatedIcon(WifiCogStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 7, 8, 11],
      origin: [18, 18],
      run: [
        [0],
        [0.14, 0, 0, 45],
        [0.38, 0, 0, 45],
        [0.5],
        [0.62],
        [0.72, 0, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [10],
      run: [
        [0],
        [0.09],
        [0.18, -0.7, -1.7],
        [0.252, -0.2, -1.1],
        [0.324, -0.7, -1.7],
        [0.468, 0, 0.6],
        [0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [9],
      run: [
        [0],
        [0.05],
        [0.14],
        [0.23, -0.7, -1.7],
        [0.302, -0.2, -1.1],
        [0.374, -0.7, -1.7],
        [0.518, 0, 0.6],
        [0.95],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [6],
      run: [
        [0],
        [0.1],
        [0.19],
        [0.28, -0.7, -1.7],
        [0.352, -0.2, -1.1],
        [0.424, -0.7, -1.7],
        [0.568, 0, 0.6],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { WifiCog as WifiCogIcon };
