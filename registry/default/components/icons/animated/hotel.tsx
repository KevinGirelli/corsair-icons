"use client";
// Generated from icons/motion/hotel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hotel as HotelStatic } from "@/registry/default/components/icons/hotel";

export const Hotel = /* @__PURE__ */ createAnimatedIcon(HotelStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 1.04],
        [0.24],
        [0.37, 0, 0, 0, 1.03, 1.07],
        [0.47, 0, 0, 0, 0.99, 0.98],
        [0.58, -1.3],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 5, 6, 7, 8],
      origin: [12, 9],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.06],
        [0.24, 0, 0, 0, 0.97],
        [0.37, 0, 0, 0, 1.08],
        [0.48, 0, 0, 0, 0.95],
        [0.6, 0.4, 0, 7],
        [0.78, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 16],
      run: [
        [0],
        [0.13, 0, -0.2],
        [0.24, 0, 0.3],
        [0.37, 0, -0.25],
        [0.48],
        [0.6, 0, 0, -6],
        [0.78, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Hotel as HotelIcon };
