"use client";
// Generated from icons/motion/chevrons-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsUpDown as ChevronsUpDownStatic } from "@/registry/default/components/icons/chevrons-up-down";

export const ChevronsUpDown = /* @__PURE__ */ createAnimatedIcon(ChevronsUpDownStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.5 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 1.5px) rotate(0deg) scale(1)", opacity: 1 },
    },
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.5 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, -1.5px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ChevronsUpDown as ChevronsUpDownIcon };
