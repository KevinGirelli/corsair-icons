"use client";
// Generated from icons/motion/bluetooth.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bluetooth as BluetoothStatic } from "@/registry/default/components/icons/bluetooth";

export const Bluetooth = /* @__PURE__ */ createAnimatedIcon(BluetoothStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.07, -1, 0, -4],
        [0.14, 1, 0, 4],
        [0.21, -1, 0, -4],
        [0.28, 1, 0, 4],
        [0.35, -1, 0, -4],
        [0.42, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.4],
        [0.5, 0, 0, 0, 0.86, 0.96],
        [0.6, 0, 0, 0, 0.86, 0.94],
        [0.74, 0, -2, 0, 1.06, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Bluetooth as BluetoothIcon };
