"use client";
// Generated from icons/motion/receipt-indian-rupee.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptIndianRupee as ReceiptIndianRupeeStatic } from "@/registry/default/components/icons/receipt-indian-rupee";

export const ReceiptIndianRupee = /* @__PURE__ */ createAnimatedIcon(ReceiptIndianRupeeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 11],
      run: [
        [0],
        [0.14, 0, 0.4, 0, 1, 0.9],
        [0.26],
        [0.38, 0, 0.4, 0, 1, 0.86],
        [0.51],
        [0.66, 0, 0, -4, 0.9],
        [0.84, 0, 0, 2, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, -0.8, 2],
        [0.22, 0, 0.2, -2],
        [0.34, 0, -1.1, -3],
        [0.47, 0, 0.2, 2],
        [0.62, 0, -1.2, 6],
        [0.8, -0.5, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptIndianRupee as ReceiptIndianRupeeIcon };
