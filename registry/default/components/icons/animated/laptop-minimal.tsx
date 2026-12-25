"use client";
// Generated from icons/motion/laptop-minimal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LaptopMinimal as LaptopMinimalStatic } from "@/registry/default/components/icons/laptop-minimal";

export const LaptopMinimal = /* @__PURE__ */ createAnimatedIcon(LaptopMinimalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.26, 0, -1.8, -6],
        [0.54, 0, -1.2, 6],
        [0.74, 0, -1.6, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.2, 1.4],
        [0.46, -1.4],
        [0.7, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { LaptopMinimal as LaptopMinimalIcon };
