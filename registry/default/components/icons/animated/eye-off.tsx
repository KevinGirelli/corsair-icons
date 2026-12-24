"use client";
// Generated from icons/motion/eye-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EyeOff as EyeOffStatic } from "@/registry/default/components/icons/eye-off";

export const EyeOff = /* @__PURE__ */ createAnimatedIcon(EyeOffStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 2],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.12, 0.12, 0],
        [0.18, 0, 0, 0, 0.16],
        [0.44, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.4224, 0, 0.6, 0, 1.02, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { EyeOff as EyeOffIcon };
