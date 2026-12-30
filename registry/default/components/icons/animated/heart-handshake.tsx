"use client";
// Generated from icons/motion/heart-handshake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartHandshake as HeartHandshakeStatic } from "@/registry/default/components/icons/heart-handshake";

export const HeartHandshake = /* @__PURE__ */ createAnimatedIcon(HeartHandshakeStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 8],
        [0.55, 0, 0, -4],
        [0.72, 0, 0, 0, 1.1, 0.94],
        [0.86, 0, 0, 0, 0.96, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.4],
        [0.28, -0.5],
        [0.42, 0.6],
        [0.58],
        [0.74, 0, -1.1],
        [0.86, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { HeartHandshake as HeartHandshakeIcon };
