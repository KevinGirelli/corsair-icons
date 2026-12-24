"use client";
// Generated from icons/motion/eye.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eye as EyeStatic } from "@/registry/default/components/icons/eye";

export const Eye = /* @__PURE__ */ createAnimatedIcon(EyeStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1, 0.3)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1, 0.3)", opacity: 1, offset: 0.5 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Eye as EyeIcon };
