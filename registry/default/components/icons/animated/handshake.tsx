"use client";
// Generated from icons/motion/handshake.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Handshake as HandshakeStatic } from "@/registry/default/components/icons/handshake";

export const Handshake = /* @__PURE__ */ createAnimatedIcon(HandshakeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.09, 0, 0, 3],
        [0.18, 0, 0, -3],
        [0.32, 0, 0, 7],
        [0.44, 0, 0, 5.5],
        [0.6, -0.4, 0, -9.5],
        [0.7, 0, 0, -8.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Handshake as HandshakeIcon };
