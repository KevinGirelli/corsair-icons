"use client";
// Generated from icons/motion/focus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Focus as FocusStatic } from "@/registry/default/components/icons/focus";

export const Focus = /* @__PURE__ */ createAnimatedIcon(FocusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.22, 1.7, 1.7],
        [0.44, -0.9, -0.9],
        [0.62, 0.8, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, -1.7, 1.7],
        [0.44, 0.9, -0.9],
        [0.62, -0.8, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.22, -1.7, -1.7],
        [0.44, 0.9, 0.9],
        [0.62, -0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.22, 1.7, -1.7],
        [0.44, -0.9, 0.9],
        [0.62, 0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.66],
        [0.44, 0, 0, 0, 1.32],
        [0.62, 0, 0, 0, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Focus as FocusIcon };
