"use client";
// Generated from icons/motion/megaphone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Megaphone as MegaphoneStatic } from "@/registry/default/components/icons/megaphone";

export const Megaphone = /* @__PURE__ */ createAnimatedIcon(MegaphoneStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [6, 14],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.28, 0, 0, -11],
        [0.38, 0, 0, -4],
        [0.48, 0, 0, -11],
        [0.7, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [8, 14],
      run: [
        [0],
        [0.18, 0, 0, 4],
        [0.34, 0, 0, -15],
        [0.44, 0, 0, 3],
        [0.55, 0, 0, -14],
        [0.76, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
  ],
});
export { Megaphone as MegaphoneIcon };
