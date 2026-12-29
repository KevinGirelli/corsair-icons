"use client";
// Generated from icons/motion/baggage-claim.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BaggageClaim as BaggageClaimStatic } from "@/registry/default/components/icons/baggage-claim";

export const BaggageClaim = /* @__PURE__ */ createAnimatedIcon(BaggageClaimStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [14.5, 14],
      run: [
        [0],
        [0.11, 1.2],
        [0.21, -0.6],
        [0.33, 1.4],
        [0.45, -0.6],
        [0.63, 0.8, -1.9, 4],
        [0.81, 0, 0.3, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.13, -1],
        [0.25, 0.4],
        [0.36, -1.1],
        [0.5, 0.3],
        [0.68, 0.9, 0, 1],
        [0.84, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [18, 20],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.92],
        [0.27],
        [0.38, 0, 0, 0, 0.92],
        [0.5],
        [0.67, 0, 0, 0, 0.9],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [9, 20],
      run: [
        [0],
        [0.19, 0, 0, 0, 0.92],
        [0.31],
        [0.42, 0, 0, 0, 0.92],
        [0.54],
        [0.71, 0, 0, 0, 0.9],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { BaggageClaim as BaggageClaimIcon };
