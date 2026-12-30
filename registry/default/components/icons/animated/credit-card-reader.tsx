"use client";
// Generated from icons/motion/credit-card-reader.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCardReader as CreditCardReaderStatic } from "@/registry/default/components/icons/credit-card-reader";

export const CreditCardReader = /* @__PURE__ */ createAnimatedIcon(CreditCardReaderStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3],
      origin: [12, 14],
      run: [
        [0],
        [0.13, 0, -0.5],
        [0.26, 0, 1.1],
        [0.47, 0, -0.5],
        [0.6, 0, 1.3],
        [0.77, 0, -0.4],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.37, 0, -1.3, -5],
        [0.47, 0, -1, 3],
        [0.6, 0, 0.2],
        [0.77, 0, 0, 1.5],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CreditCardReader as CreditCardReaderIcon };
