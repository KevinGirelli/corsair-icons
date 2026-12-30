"use client";
// Generated from icons/motion/receipt-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptText as ReceiptTextStatic } from "@/registry/default/components/icons/receipt-text";

export const ReceiptText = /* @__PURE__ */ createAnimatedIcon(ReceiptTextStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 8],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.35, 1],
        [0.28, 0, 0, 0, 1.15, 1],
        [0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.3, 1],
        [0.3, 0, 0, 0, 0.3, 1],
        [0.46, 0, 0, 0, 0.98, 1],
        [0.58],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", 0.5],
    },
    {
      parts: [0],
      origin: [8, 16],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.25, 1],
        [0.48, 0, 0, 0, 0.25, 1],
        [0.66, 0, 0, 0, 1.2, 1],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 2],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.95],
        [0.28, 0, 0, 0, 1, 1.01],
        [0.46, 0, 0, 0, 1, 1.03],
        [0.66, 0, 0, 0, 1, 1.08],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.28, 0, 0, -3],
        [0.46, 0, 0, 3],
        [0.66, 0, 0, -6.5],
        [0.84, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ReceiptText as ReceiptTextIcon };
