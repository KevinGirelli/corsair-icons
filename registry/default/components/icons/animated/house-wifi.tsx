"use client";
// Generated from icons/motion/house-wifi.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HouseWifi as HouseWifiStatic } from "@/registry/default/components/icons/house-wifi";

export const HouseWifi = /* @__PURE__ */ createAnimatedIcon(HouseWifiStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.25, 0.78],
        [0.28, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.096, 0, 0, 0, 1, 1, 0.15],
        [0.24, 0, 0, 0, 1, 1, 0.15],
        [0.416, 0, -1.1],
        [0.8],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16],
        [0.256, 0, 0, 0, 1, 1, 0.15],
        [0.4, 0, 0, 0, 1, 1, 0.15],
        [0.576, 0, -1.1],
        [0.96],
        [1],
      ],
      easing: ["linear", "linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.44],
        [0.6, 0, 0, 0, 0.98, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HouseWifi as HouseWifiIcon };
