"use client";
// Generated from icons/motion/save.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Save as SaveStatic } from "@/registry/default/components/icons/save";

export const Save = /* @__PURE__ */ createAnimatedIcon(SaveStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.2, 0, -1.6],
        [0.38, 0, 1.6, 0, 1.02, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.34],
        [0.5116, 2.2],
        [0.6172, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.34],
        [0.4588, 0, 0, 0, 1, 0.84],
        [0.67, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Save as SaveIcon };
