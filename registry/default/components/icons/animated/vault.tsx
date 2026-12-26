"use client";
// Generated from icons/motion/vault.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Vault as VaultStatic } from "@/registry/default/components/icons/vault";

export const Vault = /* @__PURE__ */ createAnimatedIcon(VaultStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 28, 0.9],
        [0.26, 0, 0, 28, 0.9],
        [0.42, 0, 0, -28, 0.9],
        [0.54, 0, 0, -28, 0.9],
        [0.62, 0, 0, -12],
        [0.7, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [3, 12],
      run: [
        [0],
        [0.6],
        [0.7, 0, 0, 0, 0.91, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Vault as VaultIcon };
