"use client";
// Generated from icons/motion/wallet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wallet as WalletStatic } from "@/registry/default/components/icons/wallet";

export const Wallet = /* @__PURE__ */ createAnimatedIcon(WalletStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 1.06],
        [0.25, 0, 0, 0, 1.03, 0.92],
        [0.41, 0, 0, 0, 1.02, 1.09],
        [0.55, 0, 0, 0, 1.04, 0.9],
        [0.74, 0, 0, -3, 0.96, 1.03],
        [0.89, 0, 0, 1, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.41, 0, 0, -3],
        [0.55, 0, 0, 1],
        [0.74, 0, -1.1, -3],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Wallet as WalletIcon };
