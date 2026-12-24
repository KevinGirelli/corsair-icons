"use client";
// Generated from icons/motion/link.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Link as LinkStatic } from "@/registry/default/components/icons/link";

export const Link = /* @__PURE__ */ createAnimatedIcon(LinkStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(1.06px, -1.06px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(-1.06px, 1.06px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Link as LinkIcon };
