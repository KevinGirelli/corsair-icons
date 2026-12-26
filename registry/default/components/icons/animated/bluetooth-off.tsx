"use client";
// Generated from icons/motion/bluetooth-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BluetoothOff as BluetoothOffStatic } from "@/registry/default/components/icons/bluetooth-off";

export const BluetoothOff = /* @__PURE__ */ createAnimatedIcon(BluetoothOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [14.5, 6],
      run: [
        [0],
        [0.13, 0.9, -0.9],
        [0.24, 0.8, -0.8],
        [0.36, 1.7, -1.7],
        [0.45, 1.3, -1.9, 6],
        [0.54, 1.9, -1.4, -6],
        [0.64, 1.6, -1.7, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.4],
        [0.52, -1.4, -1.4],
        [0.64, -0.5, -0.5],
        [0.76, -1.2, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { BluetoothOff as BluetoothOffIcon };
