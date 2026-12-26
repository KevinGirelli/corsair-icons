"use client";
// Generated from icons/motion/bluetooth-searching.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BluetoothSearching as BluetoothSearchingStatic } from "@/registry/default/components/icons/bluetooth-searching";

export const BluetoothSearching = /* @__PURE__ */ createAnimatedIcon(BluetoothSearchingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.16, -0.5, 0, -8],
        [0.34, -0.5, 0, -8],
        [0.52, -0.5, 0, 4],
        [0.74, -0.5, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.16, 0, 0, 0, 0.65],
        [0.36, 0, 0, 0, 0.65],
        [0.52, 0, 0, 0, 1.35],
        [0.62, 0, 0, 0, 1.05],
        [0.74, 0, 0, 0, 1.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [18, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.85],
        [0.38, 0, 0, 0, 0.85],
        [0.54, 1.1],
        [0.64],
        [0.76, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BluetoothSearching as BluetoothSearchingIcon };
