"use client";
// Generated from icons/motion/share.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Share as ShareStatic } from "@/registry/default/components/icons/share";

export const Share = /* @__PURE__ */ createAnimatedIcon(ShareStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.45, 0, -2],
        [0.8, 0, 0.4],
        [1],
      ],
    },
  ],
});
export { Share as ShareIcon };
