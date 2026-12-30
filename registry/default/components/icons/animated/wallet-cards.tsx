"use client";
// Generated from icons/motion/wallet-cards.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WalletCards as WalletCardsStatic } from "@/registry/default/components/icons/wallet-cards";

export const WalletCards = /* @__PURE__ */ createAnimatedIcon(WalletCardsStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, 1.1],
        [0.24, 0, 0.1],
        [0.36, 0, 1.3],
        [0.48, 0, 0.1],
        [0.6, 0, 1.5],
        [0.78, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.24, 0, -0.4],
        [0.36],
        [0.48, 0, -0.5],
        [0.6, 0, 1],
        [0.78, 0, -0.5],
        [0.9, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.36, 0, 0.5],
        [0.6, 0, 0.6],
        [0.78, 0, -1.2, 4],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { WalletCards as WalletCardsIcon };
