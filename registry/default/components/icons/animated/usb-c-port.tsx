"use client";
// Generated from icons/motion/usb-c-port.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UsbCPort as UsbCPortStatic } from "@/registry/default/components/icons/usb-c-port";

export const UsbCPort = /* @__PURE__ */ createAnimatedIcon(UsbCPortStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0.6],
        [0.21, 0, -0.8, 0, 0.12, 1],
        [0.33, 0, 0.6],
        [0.44, 0, 0.6],
        [0.55, 0, -0.8, 0, 0.12, 1],
        [0.68, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [2, 12],
      run: [
        [0],
        [0.1, 0, 1, 3],
        [0.2, 0, -1.6, -5],
        [0.33, 0, 0.8],
        [0.44, 0, 1, 3],
        [0.54, 0, -1.6, -5],
        [0.68, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { UsbCPort as UsbCPortIcon };
