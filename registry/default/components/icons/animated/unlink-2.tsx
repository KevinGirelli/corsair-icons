"use client";
// Generated from icons/motion/unlink-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Unlink2 as Unlink2Static } from "@/registry/default/components/icons/unlink-2";

export const Unlink2 = /* @__PURE__ */ createAnimatedIcon(Unlink2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.24, -1.4],
        [0.34, -0.8],
        [0.44, -1.4],
        [0.66, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24, 1.4],
        [0.34, 0.8],
        [0.44, 1.4],
        [0.66, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M15 7h2a5 5 0 0 1 0 10h-2", opacity: "0" },
    ],
    [
      "path",
      { d: "M9 17H7A5 5 0 0 1 7 7h2", opacity: "0" },
    ],
  ],
});
export { Unlink2 as Unlink2Icon };
