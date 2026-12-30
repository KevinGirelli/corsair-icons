"use client";
// Generated from icons/motion/receipt-euro.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptEuro as ReceiptEuroStatic } from "@/registry/default/components/icons/receipt-euro";

export const ReceiptEuro = /* @__PURE__ */ createAnimatedIcon(ReceiptEuroStatic, {
  duration: 775,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2325,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -0.4, 0, 0, 0.94],
        [0.27, 0.4],
        [0.41, -0.4, 0, 0, 0.9],
        [0.55, 0.4],
        [0.74, 0, 0, -6, 0.8],
        [0.89, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.55],
        [0.74, 0, 0, 0, 1.03, 0.9],
        [0.89, 0, 0, 0, 0.99, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, -0.6, 0, 3],
        [0.27, 0.6, 0, -3],
        [0.41, -0.8, 0, 5],
        [0.55, 0.7, 0, -6],
        [0.74, 0, 0.3],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptEuro as ReceiptEuroIcon };
