"use client";
// Generated from icons/motion/link-2-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Link2Off as Link2OffStatic } from "@/registry/default/components/icons/link-2-off";

export const Link2Off = /* @__PURE__ */ createAnimatedIcon(Link2OffStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 2],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [8, 12],
      run: [
        [0],
        [0.2],
        [0.36, 0, 0, 0, 0.4, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.38, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2],
        [0.38, 1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Link2Off as Link2OffIcon };
