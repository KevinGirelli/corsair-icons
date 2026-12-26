"use client";
// Generated from icons/motion/wifi-sync.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WifiSync as WifiSyncStatic } from "@/registry/default/components/icons/wifi-sync";

export const WifiSync = /* @__PURE__ */ createAnimatedIcon(WifiSyncStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 4],
      origin: [16.965, 16.105],
      run: [
        [0],
        [0.12, 0, 0, 14],
        [0.24, 0, 0, -8],
        [0.36, 0, 0, 14],
        [0.48, 0, 0, -8],
        [0.62, 0, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.12],
        [0.24, -1, -1],
        [0.36],
        [0.48, -1, -1],
        [0.62, -0.4, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [6],
      run: [
        [0],
        [0.12],
        [0.24, -1.5],
        [0.36, -0.3],
        [0.48, -1.5],
        [0.62, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.04],
        [0.13, 0, -1.4],
        [0.25],
        [0.37, 0, -1.6],
        [0.5],
        [0.62, 0, -1.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { WifiSync as WifiSyncIcon };
