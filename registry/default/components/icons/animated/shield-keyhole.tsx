"use client";
// Generated from icons/motion/shield-keyhole.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldKeyhole as ShieldKeyholeStatic } from "@/registry/default/components/icons/shield-keyhole";

export const ShieldKeyhole = /* @__PURE__ */ createAnimatedIcon(ShieldKeyholeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 11],
      run: [
        [0],
        [0.12, 0, 0, 26],
        [0.22, 0, 0, 18],
        [0.34, 0, 0, -28],
        [0.46, 0, 0, -20],
        [0.56],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.46],
        [0.54, 0, 0, 0, 0.9],
        [0.62, 0, 0, -7, 1.08],
        [0.7, 0, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.7],
    },
  ],
});
export { ShieldKeyhole as ShieldKeyholeIcon };
