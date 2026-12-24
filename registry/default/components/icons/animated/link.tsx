"use client";
// Generated from icons/motion/link.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Link as LinkStatic } from "@/registry/default/components/icons/link";

export const Link = /* @__PURE__ */ createAnimatedIcon(LinkStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.28, -1.7, 1.7],
        [0.46, 0.85, -0.85],
        [0.56, 0.7, -0.7, 5],
        [0.66, 0.6, -0.6, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.28, 1.7, -1.7],
        [0.46, -0.85, 0.85],
        [0.56, -0.7, 0.7, 5],
        [0.66, -0.6, 0.6, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Link as LinkIcon };
