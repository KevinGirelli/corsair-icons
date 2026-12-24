"use client";
// Generated from icons/motion/share.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Share as ShareStatic } from "@/registry/default/components/icons/share";

export const Share = /* @__PURE__ */ createAnimatedIcon(ShareStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0, 1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(0px, 0.4px) rotate(0deg) scale(1)", opacity: 1, offset: 0.8 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Share as ShareIcon };
