"use client";
// Generated from icons/motion/receipt-russian-ruble.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptRussianRuble as ReceiptRussianRubleStatic } from "@/registry/default/components/icons/receipt-russian-ruble";

export const ReceiptRussianRuble = /* @__PURE__ */ createAnimatedIcon(ReceiptRussianRubleStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [11, 12],
      run: [
        [0],
        [0.11, -0.35],
        [0.21, 0.35],
        [0.32, -0.4, 0, 0, 0.95],
        [0.43, 0.35],
        [0.6, 0, 0, 0, 0.84],
        [0.8, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0.7, 0, 1],
        [0.21, -0.7, 0, -1],
        [0.32, 1, 0, 1.5],
        [0.43, -1, 0, -1.5],
        [0.6, 0, -1.2, 6],
        [0.8, 0, 0.1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptRussianRuble as ReceiptRussianRubleIcon };
