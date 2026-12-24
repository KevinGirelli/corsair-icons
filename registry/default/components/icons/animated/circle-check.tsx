"use client";
// Generated from icons/motion/circle-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleCheck as CircleCheckStatic } from "@/registry/default/components/icons/circle-check";

export const CircleCheck = /* @__PURE__ */ createAnimatedIcon(CircleCheckStatic, {
  archetype: "custom",
  duration: 500,
  easing: "ease-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.9)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.5)", opacity: 0, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.5)", opacity: 0, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { CircleCheck as CircleCheckIcon };
