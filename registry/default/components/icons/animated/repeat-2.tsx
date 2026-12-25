"use client";
// Generated from icons/motion/repeat-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Repeat2 as Repeat2Static } from "@/registry/default/components/icons/repeat-2";

export const Repeat2 = /* @__PURE__ */ createAnimatedIcon(Repeat2Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.13, 1.1, -1.9],
        [0.27, 2.2, 0.3],
        [0.44, -0.6, -1.9],
        [0.6, -2.2, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.13, 1.1, 0.3],
        [0.27, 2.2, -1.9],
        [0.44, -0.6, 0.3],
        [0.6, -2.2, -1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Repeat2 as Repeat2Icon };
