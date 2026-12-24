"use client";
// Generated from icons/motion/copy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Copy as CopyStatic } from "@/registry/default/components/icons/copy";

export const Copy = /* @__PURE__ */ createAnimatedIcon(CopyStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(-1.5px, -1.5px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0.3px, 0.3px) rotate(0deg) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Copy as CopyIcon };
