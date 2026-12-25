"use client";
// Generated from icons/motion/ampersand.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ampersand as AmpersandStatic } from "@/registry/default/components/icons/ampersand";

export const Ampersand = /* @__PURE__ */ createAnimatedIcon(AmpersandStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [10, 20],
      run: [
        [0],
        [0.2, -0.8, 0, -9],
        [0.42, 0.7, 0, 8],
        [0.62, -0.4, 0, -5],
        [0.8, 0.2, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [17.5, 12],
      run: [
        [0],
        [0.2, -2.144, -1.075, 10],
        [0.42, 1.74, 1.122, 2],
        [0.62, -1.126, -0.623, -12],
        [0.8, 0.608, 0.403, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { Ampersand as AmpersandIcon };
