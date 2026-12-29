"use client";
// Generated from icons/motion/bridge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bridge as BridgeStatic } from "@/registry/default/components/icons/bridge";

export const Bridge = /* @__PURE__ */ createAnimatedIcon(BridgeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.1, 0, -0.8, 1.5],
        [0.2, 0, 0.8, -1.5],
        [0.31, 0, -1.1, 2.5],
        [0.42, 0, 1.1, -2.5],
        [0.56, 0, -1.4, 3],
        [0.74, 0, 0.8, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2, 5],
      origin: [12, 20],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.97],
        [0.31, 0, 0, 0, 1, 1.03],
        [0.42, 0, 0, 0, 1, 0.94],
        [0.56, 0, 0, 0, 1, 1.08],
        [0.74, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Bridge as BridgeIcon };
