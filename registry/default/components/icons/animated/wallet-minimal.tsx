"use client";
// Generated from icons/motion/wallet-minimal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WalletMinimal as WalletMinimalStatic } from "@/registry/default/components/icons/wallet-minimal";

export const WalletMinimal = /* @__PURE__ */ createAnimatedIcon(WalletMinimalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17, 14],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.2],
        [0.28, 0, 0, 0, 0.6],
        [0.42, 0, 0, 0, 1.2],
        [0.56, 0, 0, 0, 0.5],
        [0.74, 0, 0, 0, 1.2],
        [0.88, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, 0, 0.95, 1.02],
        [0.42],
        [0.56, 0, 0, 0, 0.92, 1.03],
        [0.74, 0, 0, -5, 1.04],
        [0.88, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, -0.5],
        [0.28, 0, 0.2],
        [0.42, 0, -0.7],
        [0.56, 0, 0.3],
        [0.74, 0, -1.3],
        [0.88, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { WalletMinimal as WalletMinimalIcon };
