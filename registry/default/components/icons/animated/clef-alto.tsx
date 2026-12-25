"use client";
// Generated from icons/motion/clef-alto.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClefAlto as ClefAltoStatic } from "@/registry/default/components/icons/clef-alto";

export const ClefAlto = /* @__PURE__ */ createAnimatedIcon(ClefAltoStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.1, -1.4],
        [0.2, 0.3],
        [0.3, -1],
        [0.42, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.3, -1.1],
        [0.42, 0.2],
        [0.54, -0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 12],
      run: [
        [0],
        [0.14],
        [0.32, 0, 0, 0, 1.16, 0.96],
        [0.5, 0, 0, 0, 0.9, 1.03],
        [0.66, 0, 0, 0, 1.05, 0.99],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ClefAlto as ClefAltoIcon };
