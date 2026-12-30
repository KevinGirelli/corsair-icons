"use client";
// Generated from icons/motion/receipt-cent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptCent as ReceiptCentStatic } from "@/registry/default/components/icons/receipt-cent";

export const ReceiptCent = /* @__PURE__ */ createAnimatedIcon(ReceiptCentStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -10, 0.9],
        [0.29, 0, 0, 10, 0.9],
        [0.44, 0, 0, -12, 0.85],
        [0.58, 0, 0, 5],
        [0.76, 0, 0, 0, 1.05],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.29, 0, 0, 0, 0.98, 1.03],
        [0.44],
        [0.58, 0, 0, 0, 1.02, 0.97],
        [0.76, 0, 0, 0, 0.98, 1.08],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.29, 0, 0, -5],
        [0.44, 0, 0, 6],
        [0.58, 0, 0, -3],
        [0.76, 0, -0.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptCent as ReceiptCentIcon };
