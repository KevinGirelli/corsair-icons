"use client";
// Generated from icons/motion/wifi.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wifi as WifiStatic } from "@/registry/default/components/icons/wifi";

export const Wifi = /* @__PURE__ */ createAnimatedIcon(WifiStatic, {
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
        [0.08, 0, 0, 0, 1.3, 0.8],
        [0.2, 0, -1.5],
        [0.32],
        [0.54, 0, 0, 0, 1.3, 0.8],
        [0.67, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14],
        [0.24, 0, -1.6],
        [0.35],
        [0.57, 0, 0.4],
        [0.69, 0, -1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.23],
        [0.33, 0, -1.6],
        [0.44],
        [0.57, 0, 0.4],
        [0.69, 0, -1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32],
        [0.42, 0, -1.6],
        [0.53],
        [0.57, 0, 0.4],
        [0.69, 0, -1.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Wifi as WifiIcon };
