"use client";
// Generated from icons/motion/bitcoin.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bitcoin as BitcoinStatic } from "@/registry/default/components/icons/bitcoin";

export const Bitcoin = /* @__PURE__ */ createAnimatedIcon(BitcoinStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, -1, 0, 0.98, 1.03],
        [0.25, 0, -0.5],
        [0.38, 0, -1.6, 4, 0.96, 1.06],
        [0.56, 0, 1, -5, 1.05, 0.88],
        [0.72, 0, 0.7, 0, 1.03, 0.92],
        [0.87, 0, -0.6, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Bitcoin as BitcoinIcon };
