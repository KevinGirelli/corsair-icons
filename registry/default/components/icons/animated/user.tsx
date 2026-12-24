"use client";
// Generated from icons/motion/user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { User as UserStatic } from "@/registry/default/components/icons/user";

export const User = /* @__PURE__ */ createAnimatedIcon(UserStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 11],
      run: [
        [0],
        [0.2, 0, -1.7],
        [0.46, 0, 1.1, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.08],
        [0.264, 0, 0, 0, 0.97, 1.1],
        [0.5032, 0, 0, 0, 1.04, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { User as UserIcon };
