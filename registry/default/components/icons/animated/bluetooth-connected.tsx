"use client";
// Generated from icons/motion/bluetooth-connected.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BluetoothConnected as BluetoothConnectedStatic } from "@/registry/default/components/icons/bluetooth-connected";

export const BluetoothConnected = /* @__PURE__ */ createAnimatedIcon(BluetoothConnectedStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.1, -1],
        [0.22, 1.6],
        [0.76, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.25, 1],
        [0.37, -1.6],
        [0.76, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.4],
        [0.49, 0, 0.6, 6],
        [0.58, 0, 0, -5],
        [0.67, 0, 0.6, 6],
        [0.77, 0, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BluetoothConnected as BluetoothConnectedIcon };
