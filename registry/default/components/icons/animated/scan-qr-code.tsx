"use client";
// Generated from icons/motion/scan-qr-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanQrCode as ScanQrCodeStatic } from "@/registry/default/components/icons/scan-qr-code";

export const ScanQrCode = /* @__PURE__ */ createAnimatedIcon(ScanQrCodeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [7],
      origin: [9.5, 9.5],
      run: [
        [0],
        [0.16, -1, -1, -8],
        [0.3, -0.8, -1, -6],
        [0.42, 0.2, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [15.5, 15.5],
      run: [
        [0],
        [0.16, 1, 1, 8],
        [0.42, 0.8, 1, 6],
        [0.54, -0.2, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [17, 7.5],
      run: [
        [0],
        [0.16, 0.9, -0.9, -16],
        [0.54, 0.9, -0.7, -12],
        [0.65, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.16, -0.9, 0.9],
        [0.6, -0.7, 0.9],
        [0.7, 0.2, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 3, 4, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.09],
        [0.58, 0, 0, 0, 1.07],
        [0.72, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ScanQrCode as ScanQrCodeIcon };
