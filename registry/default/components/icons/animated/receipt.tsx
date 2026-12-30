"use client";
// Generated from icons/motion/receipt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Receipt as ReceiptStatic } from "@/registry/default/components/icons/receipt";

export const Receipt = /* @__PURE__ */ createAnimatedIcon(ReceiptStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 2],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.8],
        [0.22, 0, 0, 0, 1, 0.88],
        [0.34, 0, 0, 0, 1, 0.85],
        [0.46, 0, 0, 0, 1, 0.95],
        [0.6, 0, 0, 0, 1, 0.91],
        [0.78, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.22, 0, 0, 2],
        [0.34, 0, 0, -2],
        [0.46, 0, 0, 3],
        [0.6, 0, 0, -3],
        [0.78, 0, 0.4, 6],
        [0.9, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Receipt as ReceiptIcon };
