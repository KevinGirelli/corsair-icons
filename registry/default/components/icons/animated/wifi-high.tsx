"use client";
// Generated from icons/motion/wifi-high.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiHigh as WifiHighStatic } from "@/registry/default/components/icons/wifi-high";

export const WifiHigh = /* @__PURE__ */ createAnimatedIcon(WifiHighStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 0, 0, -13],
        [0.4, 0, 0, 13],
        [0.62, 0, 0, -11],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.18, 0, 0, 9],
        [0.4, 0, 0, -9],
        [0.62, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.18, -1],
        [0.4, 1],
        [0.62, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { WifiHigh as WifiHighIcon };
