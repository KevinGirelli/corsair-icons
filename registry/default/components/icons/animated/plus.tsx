"use client";
// Generated from icons/motion/plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plus as PlusStatic } from "@/registry/default/components/icons/plus";

export const Plus = /* @__PURE__ */ createAnimatedIcon(PlusStatic, {
  duration: 350,
  easing: "ease-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0, 0, 0, -90],
        [0.5, 0, 0, -45, 0.85],
        [1],
      ],
      pose: [1, 0, 0, 45],
    },
  ],
});
export { Plus as PlusIcon };
