"use client";
// Generated from icons/motion/fish-symbol.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FishSymbol as FishSymbolStatic } from "@/registry/default/components/icons/fish-symbol";

export const FishSymbol = /* @__PURE__ */ createAnimatedIcon(FishSymbolStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [21, 12],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.94, 1.03],
        [0.22, 0, 0, 0, 1.01, 0.98],
        [0.34, 0, 0, 0, 0.92, 1.04],
        [0.47, 0, 0, 0, 1.02, 0.97],
        [0.61, 0, 0, 0, 0.88, 1.05],
        [0.79, 0, 0, 0, 1.01, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [21, 12],
      run: [
        [0],
        [0.11, 0, 0, 2.5],
        [0.22, 0, 0, -2.5],
        [0.34, 0, 0, 4],
        [0.47, 0, 0, -4],
        [0.61, 0.4, 0, 1.5],
        [0.79, -0.6, 1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { FishSymbol as FishSymbolIcon };
