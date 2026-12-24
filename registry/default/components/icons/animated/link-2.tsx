"use client";
// Generated from icons/motion/link-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Link2 as Link2Static } from "@/registry/default/components/icons/link-2";

export const Link2 = /* @__PURE__ */ createAnimatedIcon(Link2Static, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.26, 1.4],
        [0.52, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, -1.4],
        [0.52, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.72, 1],
        [0.52, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Link2 as Link2Icon };
