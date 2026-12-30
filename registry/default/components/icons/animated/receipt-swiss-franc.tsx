"use client";
// Generated from icons/motion/receipt-swiss-franc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReceiptSwissFranc as ReceiptSwissFrancStatic } from "@/registry/default/components/icons/receipt-swiss-franc";

export const ReceiptSwissFranc = /* @__PURE__ */ createAnimatedIcon(ReceiptSwissFrancStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3],
      origin: [11, 12],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.25, 0, 0, 4],
        [0.35, 0, 0, -4],
        [0.48, 0, 0, -4],
        [0.64, 0, 0, 0, 0.8],
        [0.83, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", "linear", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.25, 0, 0, 6],
        [0.35, 0, 0, -6.5],
        [0.48, 0, 0, -6.5],
        [0.64, 0, 0, 2],
        [0.83, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", "linear", "", 0.5],
    },
  ],
});
export { ReceiptSwissFranc as ReceiptSwissFrancIcon };
