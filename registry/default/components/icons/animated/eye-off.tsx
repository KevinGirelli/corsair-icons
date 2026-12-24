"use client";
// Generated from icons/motion/eye-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EyeOff as EyeOffStatic } from "@/registry/default/components/icons/eye-off";

export const EyeOff = /* @__PURE__ */ createAnimatedIcon(EyeOffStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0, 1, 2],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1, 0.6)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [3],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1.1)", opacity: 1, offset: 0.65 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { EyeOff as EyeOffIcon };
