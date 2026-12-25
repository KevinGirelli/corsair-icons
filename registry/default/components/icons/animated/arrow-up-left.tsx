"use client";
// Generated from icons/motion/arrow-up-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpLeft as ArrowUpLeftStatic } from "@/registry/default/components/icons/arrow-up-left";

export const ArrowUpLeft = /* @__PURE__ */ createAnimatedIcon(ArrowUpLeftStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [17, 17],
      run: [
        [0],
        [0.17, 0, 0, 15, 0.95],
        [0.36, 0, 0, -15, 0.95],
        [0.5, 0.8, 0.8, 0, 0.84],
        [0.66, -2.8, -2.8, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { ArrowUpLeft as ArrowUpLeftIcon };
