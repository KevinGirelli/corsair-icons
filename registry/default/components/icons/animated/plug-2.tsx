"use client";
// Generated from icons/motion/plug-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plug2 as Plug2Static } from "@/registry/default/components/icons/plug-2";

export const Plug2 = /* @__PURE__ */ createAnimatedIcon(Plug2Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 8],
      run: [
        [0],
        [0.09, 0, 0, -14],
        [0.18, 0, 0, 6],
        [0.27],
        [0.56, 0, 0, -8],
        [0.72, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [15, 8],
      run: [
        [0],
        [0.24],
        [0.33, 0, 0, 14],
        [0.42, 0, 0, -6],
        [0.56, 0, 0, 8],
        [0.72, 0, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.46],
        [0.58, 0, 0, 0, 1.05, 0.92],
        [0.72, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Plug2 as Plug2Icon };
