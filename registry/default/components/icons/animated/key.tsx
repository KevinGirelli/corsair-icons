"use client";
// Generated from icons/motion/key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Key as KeyStatic } from "@/registry/default/components/icons/key";

export const Key = /* @__PURE__ */ createAnimatedIcon(KeyStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [15.5, 7.5],
      run: [
        [0],
        [0.14, 0, 0, 11],
        [0.32, 0, 0, -16],
        [0.44, 0, 0, 6],
        [0.56, 0, 2.2, 2],
        [0.66, 0, -1.4, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { Key as KeyIcon };
