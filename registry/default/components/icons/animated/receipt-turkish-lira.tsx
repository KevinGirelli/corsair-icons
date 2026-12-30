"use client";
// Generated from icons/motion/receipt-turkish-lira.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptTurkishLira as ReceiptTurkishLiraStatic } from "@/registry/default/components/icons/receipt-turkish-lira";

export const ReceiptTurkishLira = /* @__PURE__ */ createAnimatedIcon(ReceiptTurkishLiraStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.86],
        [0.27, 0, 0, 0, 1, 1.02],
        [0.41, 0, 0, 0, 1, 0.83],
        [0.55, 0, 0, 0, 1, 1.03],
        [0.74, 0, 0, 0, 1.04, 0.9],
        [0.9, 0, 0, 0, 0.99, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -3, 1, 0.86],
        [0.27, 0, 0, 0, 1, 1.02],
        [0.41, 0, 0, 3, 1, 0.83],
        [0.55, 0, 0, 0, 1, 1.03],
        [0.74, 0, 0, -3, 0.96, 0.85],
        [0.9, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.27, 0, 0, -1],
        [0.41, 0, 0, -5],
        [0.55, 0, 0, 1],
        [0.74, 0, 0, 6.5],
        [0.9, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptTurkishLira as ReceiptTurkishLiraIcon };
