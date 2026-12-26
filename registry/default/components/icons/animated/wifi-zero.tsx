"use client";
// Generated from icons/motion/wifi-zero.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiZero as WifiZeroStatic } from "@/registry/default/components/icons/wifi-zero";

export const WifiZero = /* @__PURE__ */ createAnimatedIcon(WifiZeroStatic, {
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
        [0.14, -3.5],
        [0.26, -3.5],
        [0.46, 3.5],
        [0.58, 3.5],
        [0.7],
        [0.8, 0, 0, 0, 1.15, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { WifiZero as WifiZeroIcon };
