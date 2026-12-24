"use client";
// Generated from icons/motion/external-link.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ExternalLink as ExternalLinkStatic } from "@/registry/default/components/icons/external-link";

export const ExternalLink = /* @__PURE__ */ createAnimatedIcon(ExternalLinkStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.2, -1.3, 1.3],
        [0.42, 2.6, -2.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [3, 21],
      run: [
        [0],
        [0.2],
        [0.392, -1, 1, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ExternalLink as ExternalLinkIcon };
