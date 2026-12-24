"use client";
// Generated from icons/motion/link.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Link as LinkStatic } from "@/registry/default/components/icons/link";

export const Link = /* @__PURE__ */ createAnimatedIcon(LinkStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.45, 1.06, -1.06],
        [1],
      ],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.45, -1.06, 1.06],
        [1],
      ],
    },
  ],
});
export { Link as LinkIcon };
