"use client";
// Generated from icons/motion/faucet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Faucet as FaucetStatic } from "@/registry/default/components/icons/faucet";

export const Faucet = /* @__PURE__ */ createAnimatedIcon(FaucetStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10.2, 6],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.86, 1],
        [0.22, 0, 0, 0, 1.03, 1],
        [0.34, 0, 0, 0, 0.82, 1],
        [0.45, 0, 0, 0, 1.04, 1],
        [0.53, 0, 0, 0, 0.8, 1],
        [0.68, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [13.8, 6],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.05, 1],
        [0.22, 0, 0, 0, 0.88, 1],
        [0.34, 0, 0, 0, 1.05, 1],
        [0.45, 0, 0, 0, 0.84, 1],
        [0.53, 0, 0, 0, 1.06, 1],
        [0.68, 0, 0, 0, 0.9, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [22, 15],
      run: [
        [0],
        [0.11, 0, 0, -1.2],
        [0.22],
        [0.34, 0, 0, -2],
        [0.45],
        [0.53, 0, 0, 1],
        [0.68, -1, 0, -3.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Faucet as FaucetIcon };
