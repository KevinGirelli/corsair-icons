"use client";
// Generated from icons/motion/save-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SaveCheck as SaveCheckStatic } from "@/registry/default/components/icons/save-check";

export const SaveCheck = /* @__PURE__ */ createAnimatedIcon(SaveCheckStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      run: [
        [0],
        [0.14, 0, 2],
        [0.23, 0, 1.5],
        [0.32, 0, 2],
        [0.41, 0, 1.5],
        [0.48, 0, 2],
        [0.64, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [18, 19],
      run: [
        [0],
        [0.14, 0, 2],
        [0.23, 0, 1.5],
        [0.32, 0, 2],
        [0.41, 0, 1.5],
        [0.48, 0, 2],
        [0.64, 0.9, -2.7, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SaveCheck as SaveCheckIcon };
