"use client";
// Generated from icons/motion/shield-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldCheck as ShieldCheckStatic } from "@/registry/default/components/icons/shield-check";

export const ShieldCheck = /* @__PURE__ */ createAnimatedIcon(ShieldCheckStatic, {
  duration: 500,
  easing: "ease-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.3, 0, 0, 0, 0.9],
        [1],
      ],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0, 0, 0, 0, 0.5, 0.5, 0],
        [0.3, 0, 0, 0, 0.5, 0.5, 0],
        [1],
      ],
    },
  ],
  still: ["filled"],
  tone: [0],
});
export { ShieldCheck as ShieldCheckIcon };
