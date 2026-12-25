"use client";
// Generated from icons/motion/save-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SavePlus as SavePlusStatic } from "@/registry/default/components/icons/save-plus";

export const SavePlus = /* @__PURE__ */ createAnimatedIcon(SavePlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 1.2, 0, 1, 0.96],
        [0.27, 0, -1.8],
        [0.42, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [19, 19],
      run: [
        [0],
        [0.22],
        [0.32, -0.3, -1.2, 0, 0.35, 1],
        [0.42, -0.3, -1.6],
        [0.52, -0.2, -1.3, 0, 0.35, 1],
        [0.64, 0, 0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { SavePlus as SavePlusIcon };
