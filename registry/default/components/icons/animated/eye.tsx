"use client";
// Generated from icons/motion/eye.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eye as EyeStatic } from "@/registry/default/components/icons/eye";

export const Eye = /* @__PURE__ */ createAnimatedIcon(EyeStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, 0, 0, 1, 0.3],
        [0.5, 0, 0, 0, 1, 0.3],
        [1],
      ],
    },
  ],
});
export { Eye as EyeIcon };
