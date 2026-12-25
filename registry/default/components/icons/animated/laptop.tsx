"use client";
// Generated from icons/motion/laptop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Laptop as LaptopStatic } from "@/registry/default/components/icons/laptop";

export const Laptop = /* @__PURE__ */ createAnimatedIcon(LaptopStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.1, 0, -1.4, 2],
        [0.2, 0, 0.4],
        [0.3, 0, -1.4, -2],
        [0.4, 0, 0.4],
        [0.6, 1.4, -1.2, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Laptop as LaptopIcon };
