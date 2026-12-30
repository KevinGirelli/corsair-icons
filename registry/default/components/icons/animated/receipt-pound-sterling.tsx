"use client";
// Generated from icons/motion/receipt-pound-sterling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptPoundSterling as ReceiptPoundSterlingStatic } from "@/registry/default/components/icons/receipt-pound-sterling";

export const ReceiptPoundSterling = /* @__PURE__ */ createAnimatedIcon(ReceiptPoundSterlingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      origin: [12, 17],
      run: [
        [0],
        [0.15, 0, 0, 0, 1, 0.87],
        [0.28, 0, 0, 0, 1, 1.03],
        [0.42, 0, 0, 0, 0.97, 0.81],
        [0.56, 0, 0, 0, 1, 1.04],
        [0.74, 0, 0, 0, 0.88],
        [0.89, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.99, 1.03],
        [0.28],
        [0.42, 0, 0, 0, 0.98, 1.05],
        [0.56, 0, 0, 0, 1.02, 0.99],
        [0.74, 0, 0, 0, 0.97, 1.08],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, 2],
        [0.28, 0, 0, -1],
        [0.42, 0, 0, 4],
        [0.56, 0, 0, -1],
        [0.74, 0, 0, -6],
        [0.89, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ReceiptPoundSterling as ReceiptPoundSterlingIcon };
