"use client";
// Generated from icons/motion/usb.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Usb as UsbStatic } from "@/registry/default/components/icons/usb";

export const Usb = /* @__PURE__ */ createAnimatedIcon(UsbStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, 1.4, -1.4],
        [0.18, -0.8, 0.8, 8],
        [0.31, 1.4, -1.4, 8],
        [0.4, -0.8, 0.8],
        [0.54, -1.4, 1.4],
        [0.67, 2, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.551],
        [0.665, 0, 0, 0, 1.4],
        [0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: "center",
      run: [
        [0],
        [0.05],
        [0.601],
        [0.715, 0, 0, 0, 1.4],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Usb as UsbIcon };
