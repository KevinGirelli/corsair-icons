"use client";
// Generated from icons/motion/plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plus as PlusStatic } from "@/registry/default/components/icons/plus";

export const Plus = /* @__PURE__ */ createAnimatedIcon(PlusStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2352, 0, 0, 0, 0.12, 1],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16],
        [0.3952, 0, 0, 0, 1, 0.12],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Plus as PlusIcon };
