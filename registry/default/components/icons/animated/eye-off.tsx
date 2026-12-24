"use client";
// Generated from icons/motion/eye-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EyeOff as EyeOffStatic } from "@/registry/default/components/icons/eye-off";

export const EyeOff = /* @__PURE__ */ createAnimatedIcon(EyeOffStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.4, 0, 0, 0, 1, 0.6],
        [1],
      ],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.3],
        [0.65, 0, 0, 0, 1.1],
        [1],
      ],
    },
  ],
});
export { EyeOff as EyeOffIcon };
