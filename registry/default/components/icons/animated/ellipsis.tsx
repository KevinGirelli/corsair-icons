"use client";
// Generated from icons/motion/ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ellipsis as EllipsisStatic } from "@/registry/default/components/icons/ellipsis";

export const Ellipsis = /* @__PURE__ */ createAnimatedIcon(EllipsisStatic, {
  archetype: "custom",
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [2],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.6 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.2 },
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.5 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.8 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Ellipsis as EllipsisIcon };
